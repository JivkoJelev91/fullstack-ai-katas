// Wraps every exported function, class and object with methods of src/, so a call from a test is shown as INPUT and OUTPUT (see log-calls.ts).
import type { Plugin } from "vite";

export function logCalls(): Plugin {
  return {
    name: "log-calls",
    enforce: "post",
    transform(code, id) {
      const file = id.replace(/\\/g, "/").split("?")[0]!;
      if (!/\/src\/.*\.ts$/.test(file) || file.includes("/node_modules/")) return null;
      const names = new Set<string>();
      let changed = code.replace(/^export (?:(?:async )?function\*? ?|class |let )([\w$]+)/gm, (line, name: string) => {
        names.add(name);
        return line;
      });
      // `export const f = () => …` can't be wrapped later, so it becomes `let`.
      changed = changed.replace(/^export const ([\w$]+) =/gm, (_line, name: string) => {
        names.add(name);
        return `export let ${name} =`;
      });
      if (names.size === 0) return null;
      const wrap = [...names].map((name) => `${name} = globalThis.__logCall(${name}, ${JSON.stringify(name)});`).join(" ");
      return { code: `${changed}\nif (globalThis.__logCall) { ${wrap} }\n`, map: null };
    },
  };
}
