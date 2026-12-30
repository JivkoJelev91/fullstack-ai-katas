import path from "node:path";
import type { Reporter, TestCase, TestModule } from "vitest/node";

// Prints one line per test in the form:
//   PASS EXPRESS-001: Creates a task successfully
//   FAIL EXPRESS-001: Returns 404 when the task does not exist
// The task ID is taken from the outermost `describe` block of each test file.

const useColor = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code: number, text: string) => (useColor ? `\x1b[${code}m${text}\x1b[0m` : text);
const green = (t: string) => paint(32, t);
const red = (t: string) => paint(31, t);
const yellow = (t: string) => paint(33, t);
const dim = (t: string) => paint(2, t);
const bold = (t: string) => paint(1, t);

/** In a terminal, 10001 times "x" is printed as "xxxxxxxxxx…(10001 characters)". The plan page gets the full text and has a button for it. */
const shorten = (text: string) =>
  process.stdout.isTTY ? text.replace(/(.)\1{39,}/g, (run, char: string) => `${char.repeat(10)}…(${run.length} characters)`) : text;

interface ErrorLike {
  message?: string;
  name?: string;
  expected?: string;
  actual?: string;
  diff?: string;
  stacks?: Array<{ file: string; line: number; column: number }>;
}

function describePath(testCase: TestCase): string[] {
  const names: string[] = [];
  let parent = testCase.parent;
  while (parent.type === "suite") {
    names.unshift(parent.name);
    parent = parent.parent;
  }
  return names;
}

function label(testCase: TestCase): { id: string; title: string } {
  const suites = describePath(testCase);
  const id = suites[0] ?? path.basename(testCase.module.moduleId);
  const title = shorten([...suites.slice(1), testCase.name].join(" > "));
  return { id, title };
}

function indent(text: string, prefix = "      "): string {
  return text
    .split("\n")
    .map((line) => prefix + line)
    .join("\n");
}

/** A printed value as plain code: on one line when it is short. */
function asCode(lines: string[]): string {
  // A text of several lines stays as it is.
  if (!/^\s*[[{]\s*$/.test(lines[0] ?? "")) return truncate(lines.join("\n"));
  const trimmed = lines.map((line) => line.trim()).filter(Boolean);
  const closes = (line?: string) => line === undefined || /^[\]}]/.test(line);
  const short = trimmed.reduce((text, line, i) => {
    const part = closes(trimmed[i + 1]) ? line.replace(/,$/, "") : line;
    const glued = i === 0 || trimmed[i - 1]!.endsWith("[") || line.startsWith("]");
    return text + (glued ? "" : " ") + part;
  }, "");
  return short.length <= 100 ? short : truncate(lines.join("\n").trimEnd());
}

/** One side of a diff, without - and +. */
const oneSide = (body: string[], other: "-" | "+") => asCode(body.filter((line) => !line.startsWith(other)).map((line) => line.slice(2)));

/** The two values, one under the other. */
function expectedReceived(expected: string, received: string): string[] {
  return [green("EXPECTED ->"), indent(expected, "  "), red("RECEIVED ->"), indent(received, "  ")];
}

/** For objects and arrays: only the fields that are different, or the whole value when they are nested. */
function describeDifference(error: ErrorLike): string[] | null {
  const body = (error.diff ?? "").replace(/\x1b\[[0-9;]*m/g, "").split("\n").slice(3);
  const changed = body.filter((line) => /^[-+]/.test(line));
  if (body.length < 3 || changed.length === 0) return null;

  // A long diff leaves out the equal lines ("@@ … @@"), so show both values whole.
  if (/^(\x1b\[[0-9;]*m)*@@/m.test(error.diff ?? "")) {
    return expectedReceived(asCode((error.expected ?? "").split("\n")), asCode((error.actual ?? "").split("\n")));
  }

  const fields = new Map<string, string[]>();
  for (const line of changed) {
    const field = /^[-+]   "([^"]+)": (.*[^[{]),$/.exec(line);
    if (!field) return expectedReceived(oneSide(body, "+"), oneSide(body, "-"));
    fields.set(field[1]!, [...(fields.get(field[1]!) ?? []), line]);
  }
  return [...fields].flatMap(([name, both]) => {
    const value = (sign: string) => both.find((line) => line.startsWith(sign))?.replace(/^[-+]   "[^"]+": (.*),$/, "$1") ?? "(missing)";
    return [bold(name), ...expectedReceived(value("-"), value("+")).map((line) => indent(line, "  "))];
  });
}

/** `expected "verify" to not be called at all, but actually been called 1 times` + the calls → EXPECTED / RECEIVED lines. */
function describeUnwantedCalls(message: string): string | null {
  const found = /^(?:(.*?): )?expected "(.+?)" to not be called at all, but actually been called (\d+) times/.exec(message);
  if (!found) return null;
  const [, rule, mock, count] = found;
  const name = mock === "vi.fn()" || mock === "spy" ? "the function" : mock!;
  const calls = [...message.matchAll(/call:\s*\n\s*Array \[([^]*?)\n\s*\]/g)].map(
    ([, args]) => `${name}(${args!.split("\n").map((arg) => arg.trim().replace(/,$/, "")).filter(Boolean).join(", ")})`,
  );
  return [
    ...(rule ? [`${rule}.`] : []),
    `${green("EXPECTED ->")} ${name} is not called`,
    `${red("RECEIVED ->")} called ${count} time${count === "1" ? "" : "s"}${calls.length ? `: ${calls.join(", ")}` : ""}`,
  ].join("\n");
}

/** "returns 401 without an Authorization header" → "status 401, body { "error": ... } with any text". */
function expectedFromName(name: string): string {
  const status = /\b(?:returns?|answers?|responds?(?: with)?) ([1-5]\d\d)\b/.exec(name)?.[1];
  if (!status) return name;
  return Number(status) >= 400 ? `status ${status}, body { "error": ... } with any text` : `status ${status}`;
}

function formatError(error: ErrorLike, root: string): string {
  const lines: string[] = [];
  const unwanted = describeUnwantedCalls(error.message ?? "");
  if (unwanted) error = { ...error, message: unwanted, expected: undefined, actual: undefined, diff: undefined };
  // `rejects` on a function that returned: Vitest prints "rejected promise" as the expected value, which means nothing to the user.
  const resolved = /^promise resolved (.*) instead of rejecting/s.exec(error.message ?? "");
  if (resolved) {
    return shorten(
      ["It returned a value, but it must throw an error.", `${green("EXPECTED ->")} throws (see the test name)`, `${red("RECEIVED ->")} returned ${resolved[1]}`].join("\n"),
    );
  }
  const name = error.name && error.name !== "AssertionError" && error.name !== "Error" ? `${error.name}: ` : "";
  let message = (error.message ?? String(error)).replace(" // Object.is equality", "").trim();
  // A field-by-field difference makes sense only when both sides are objects or arrays; otherwise (e.g. undefined) show both whole.
  const isObject = (text?: string) => /^(Object|Array|Map|Set|\{|\[)/.test(String(text ?? "").trim());
  const difference = isObject(error.expected) && isObject(error.actual) ? describeDifference(error) : null;
  // Vitest's own text ("expected { id: 'n1', …(5) } to match object …") hides the fields, so the difference replaces it.
  if (difference) message = message.replace(/(^|: )expected [^]* to (match object|deeply equal|strictly equal|equal) [^]*$/, "") || "Wrong result";
  lines.push(`${name}${message}`);
  if (difference) {
    lines.push(...difference);
  } else if (error.expected !== undefined && error.actual !== undefined && !message.includes("\n")) {
    lines.push(...expectedReceived(asCode(error.expected.split("\n")), asCode(error.actual.split("\n"))));
  }
  const testFrame = error.stacks?.find((frame) => {
    const file = frame.file.replace(/\\/g, "/");
    return file.includes("/tests/") && !file.includes("/tests/support/");
  });
  if (testFrame) {
    lines.push(dim(`at ${path.relative(root, testFrame.file).replace(/\\/g, "/")}:${testFrame.line}`));
  }
  return shorten(lines.join("\n"));
}

function truncate(text: string, max = 1500): string {
  return text.length > max ? `${text.slice(0, max)}\n... (truncated)` : text;
}

export default class TaskReporter implements Reporter {
  private passed = 0;
  private failed = 0;
  private skipped = 0;
  private root = process.cwd();

  /** console.log from the task's code, kept per test until that test's result is printed. */
  private logs = new Map<string, string[]>();

  onInit(vitest: { config: { root: string } }): void {
    this.root = vitest.config.root;
  }

  onUserConsoleLog(log: { content: string; taskId?: string }): void {
    const key = log.taskId ?? "";
    const lines = this.logs.get(key) ?? [];
    lines.push(log.content.replace(/\n$/, ""));
    this.logs.set(key, lines);
  }

  private printLogs(key: string): void {
    for (const content of this.logs.get(key) ?? []) {
      for (const line of content.split("\n")) console.log(indent(`${bold("LOG:")} ${line}`));
    }
    this.logs.delete(key);
  }

  onTestCaseResult(testCase: TestCase): void {
    const { id, title } = label(testCase);
    const result = testCase.result();
    if (result.state === "passed") {
      this.passed++;
      console.log(`${green("PASS")} ${bold(id)}: ${title}`);
      this.printRequests(testCase);
    } else if (result.state === "failed") {
      this.failed++;
      console.log(`${red("FAIL")} ${bold(id)}: ${title}`);
      const errors = (result.errors ?? []) as ErrorLike[];
      const timedOut = errors.some((error) => /^Test timed out in/.test(error.message ?? ""));
      // A timeout stops the test before it checks the answer, so the expected answer comes from the test's name.
      this.printRequests(testCase, timedOut ? [`EXPECTED: ${expectedFromName(testCase.name)}`] : []);
      for (const error of errors) {
        if (/^Test timed out in/.test(error.message ?? "")) {
          console.log(indent(`The test waited ${testCase.project.config.testTimeout / 1000} s for an answer and stopped.`));
          continue;
        }
        console.log(indent(formatError(error, this.root)));
      }
    } else if (result.state === "skipped") {
      this.skipped++;
      console.log(`${yellow("SKIP")} ${bold(id)}: ${title}`);
    }
  }

  /** What the test sent and got back, and the line of the test, where its data is. */
  private printRequests(testCase: TestCase, extra: string[] = []): void {
    this.printLogs(testCase.id);
    const { requests = [] } = testCase.meta() as { requests?: string[] };
    for (const line of [...requests.slice(-10), ...extra]) console.log(indent(shorten(line)));
    const line = testCase.location?.line;
    if (line) console.log(indent(dim(`test: ${path.relative(this.root, testCase.module.moduleId).replace(/\\/g, "/")}:${line}`)));
  }

  onTestRunEnd(testModules: ReadonlyArray<TestModule>, unhandledErrors: ReadonlyArray<ErrorLike>): void {
    if (this.logs.size > 0) console.log(`\n${bold("Other logs:")}`);
    for (const key of [...this.logs.keys()]) this.printLogs(key);
    let moduleErrors = 0;
    for (const testModule of testModules) {
      const errors = testModule.errors();
      if (errors.length === 0) continue;
      moduleErrors++;
      const file = path.relative(this.root, testModule.moduleId).replace(/\\/g, "/");
      console.log(`\n${red("ERROR")} Could not run ${file}`);
      for (const error of errors) console.log(indent(formatError(error as ErrorLike, this.root)));
    }
    for (const error of unhandledErrors) {
      console.log(`\n${red("ERROR")} Unhandled error during the test run`);
      console.log(indent(formatError(error, this.root)));
    }

    const parts = [`${this.passed}/${this.passed + this.failed} tests pass`, `${this.failed} failed`];
    if (this.skipped > 0) parts.push(`${this.skipped} skipped`);
    if (moduleErrors > 0) parts.push(`${moduleErrors} file(s) could not run`);
    const ok = this.failed === 0 && moduleErrors === 0 && unhandledErrors.length === 0 && this.passed > 0;
    console.log(`\n${bold("Final result:")} ${(ok ? green : red)(parts.join(", ") + ".")}`);
    this.passed = this.failed = this.skipped = 0;
  }
}
