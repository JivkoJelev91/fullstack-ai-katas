// When a test calls a function of the task, remembers what went in and what came out, so the reporter shows them as INPUT and OUTPUT.
// Only calls made by the test itself are shown, not the calls inside the task.
const cut = (text: string) => (text.length > 300 ? `${text.slice(0, 300)}…` : text);

/** The class of the test database, when the project has it: a database is shown as `db`, not as what is inside the client. */
let Pglite: (new (...args: never[]) => object) | undefined;

function show(value: unknown): string {
  if (value === undefined) return "undefined";
  if (typeof value === "function") return `[function ${value.name || "anonymous"}]`;
  if (typeof value === "string") return JSON.stringify(value);
  // JSON.stringify shows an Error as {}; show it the way the task .md writes it.
  if (value instanceof Error) return `Error(${JSON.stringify(value.message)})`;
  if (Pglite && value instanceof Pglite) return "db";
  const seen = new WeakSet<object>();
  try {
    const text = JSON.stringify(value, (_key, item: unknown) => {
      if (typeof item === "function") return `[function ${item.name || "anonymous"}]`;
      if (typeof item === "bigint") return `${item}n`;
      if (item instanceof Error) return `Error(${JSON.stringify(item.message)})`;
      if (item instanceof Map) return Object.fromEntries(item);
      if (item instanceof Set) return [...item];
      if (item && typeof item === "object") {
        if (seen.has(item)) return "[circular]";
        seen.add(item);
      }
      return item;
    });
    return text ?? String(value);
  } catch {
    return String(value);
  }
}

/** `depth` is the line of the stack with the caller: 0 is "Error", then calledByTest, then the wrapper. */
const calledByTest = (depth: number) => {
  const caller = (new Error().stack ?? "").split("\n")[depth - 1] ?? "";
  return /[\\/]tests[\\/]/.test(caller) && !/[\\/]tests[\\/]support[\\/]/.test(caller);
};

const isClass = (value: unknown): value is new (...args: unknown[]) => object =>
  typeof value === "function" && /^class[\s{]/.test(Function.prototype.toString.call(value));

/** A class: `new AnswerCache(2)` and every method call of its objects, as `answerCache.get("a")`. */
function logClass<C extends new (...args: unknown[]) => object>(Class: C, name: string): C {
  const instance = name.charAt(0).toLowerCase() + name.slice(1);
  const own = Class.prototype as Record<string, unknown>;
  const done = new Set<string>(["constructor"]);
  for (let proto = own; proto && proto !== Object.prototype; proto = Object.getPrototypeOf(proto)) {
    for (const key of Object.getOwnPropertyNames(proto)) {
      const descriptor = Object.getOwnPropertyDescriptor(proto, key);
      if (done.has(key) || typeof descriptor?.value !== "function") continue;
      done.add(key);
      Object.defineProperty(own, key, { ...descriptor, value: wrapFunction(descriptor.value, `${instance}.${key}`) });
    }
  }
  const proxy: C = new Proxy(Class, {
    construct(target, args, newTarget) {
      const log = (globalThis as { testLog?: string[] }).testLog;
      if (log && calledByTest(4)) log.push(`INPUT:  new ${name}(${cut(args.map(show).join(", "))})`);
      return Reflect.construct(target, args, newTarget === proxy ? target : newTarget);
    },
  });
  return proxy;
}

/** An object with methods, like a graph: `graph.invoke(…)`. */
function logObject<O extends object>(value: O, name: string): O {
  const methods = new Map<PropertyKey, unknown>();
  const proxy: O = new Proxy(value, {
    get(target, key) {
      const item = Reflect.get(target, key, target);
      if (typeof item !== "function" || isClass(item) || typeof key === "symbol") return item;
      if (!methods.has(key)) {
        // One more function between the test and the wrapper, so the caller is one line lower.
        const wrapped = wrapFunction(item as (...args: unknown[]) => unknown, `${name}.${key}`, 5);
        methods.set(key, function (this: unknown, ...args: unknown[]) {
          return wrapped.apply(this === proxy ? target : this, args);
        });
      }
      return methods.get(key);
    },
  });
  return proxy;
}

function logCall<F>(value: F, name: string): F {
  if (isClass(value)) return logClass(value, name) as F;
  if (typeof value === "function") return wrapFunction(value as unknown as (...args: unknown[]) => unknown, name, 4) as F;
  // Objects made by a class (a graph) or with functions in them; data like arrays and USERS stays as it is.
  const hasMethods = (item: object) => Object.getPrototypeOf(item) !== Object.prototype || Object.values(item).some((field) => typeof field === "function");
  if (value && typeof value === "object" && !Array.isArray(value) && hasMethods(value)) return logObject(value, name);
  return value;
}

/** `write` writes its own lines instead of INPUT and OUTPUT. */
function wrapFunction(original: (...args: unknown[]) => unknown, name: string, depth = 4, write?: (args: unknown[], value: unknown) => string[]) {
  const wrapped = function (this: unknown, ...args: unknown[]) {
    const log = (globalThis as { testLog?: string[] }).testLog;
    if (!log || !calledByTest(depth)) return original.apply(this, args);
    const input = `INPUT:  ${name}(${cut(args.map(show).join(", "))})`;
    const succeeded = (value: unknown) => log.push(...(write ? write(args, value).map(cut) : [input, `OUTPUT: ${cut(show(value))}`]));
    const done = (output: string) => log.push(input, `OUTPUT: ${cut(output)}`);
    const failed = (error: unknown) => done(`throws "${error instanceof Error ? error.message : String(error)}"`);
    let result: unknown;
    try {
      result = original.apply(this, args);
    } catch (error) {
      failed(error);
      throw error;
    }
    // A function that makes an app or a handler: the test shows its requests instead.
    if (typeof result === "function") return result;
    if (result instanceof Promise) {
      return result.then(
        (value) => (succeeded(value), value),
        (error) => (failed(error), Promise.reject(error)),
      );
    }
    succeeded(result);
    return result;
  };
  Object.defineProperty(wrapped, "name", { value: original.name });
  Object.defineProperty(wrapped, "length", { value: original.length });
  return wrapped;
}

(globalThis as { __logCall?: typeof logCall }).__logCall = logCall;

// SQL tasks: the test fills the tables with `db.exec` and reads them with `db.query`. Neither is INPUT: INPUT is only the call of the user's function.
const sql = {
  exec: ([text]: unknown[]) => {
    const rows = String(text).split(";").map((part) => part.replace(/\s+/g, " ").trim()).filter((part) => part && !part.startsWith("CREATE TABLE"));
    return rows.length ? [`DATABASE before the call: ${rows.join("; ")}`] : [];
  },
  query: (_args: unknown[], value: unknown) => [`TABLE after the call: ${show((value as { rows?: unknown }).rows)}`],
};
try {
  const { PGlite } = await import("@electric-sql/pglite");
  Pglite = PGlite;
  for (let proto = PGlite.prototype; proto && proto !== Object.prototype; proto = Object.getPrototypeOf(proto)) {
    for (const key of ["query", "exec"] as const) {
      const descriptor = Object.getOwnPropertyDescriptor(proto, key);
      if (typeof descriptor?.value !== "function" || Object.hasOwn(PGlite.prototype, `__logged_${key}`)) continue;
      Object.defineProperty(PGlite.prototype, key, { ...descriptor, value: wrapFunction(descriptor.value, `db.${key}`, 4, sql[key]) });
      Object.defineProperty(PGlite.prototype, `__logged_${key}`, { value: true });
    }
  }
} catch {
  // No PGlite in this project: nothing to show.
}
