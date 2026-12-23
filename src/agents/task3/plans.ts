// The makePlan of the examples (used by try.ts and the tests). You don't change this file.
import type { Step } from "./task3";

/** A step that returns `text`. */
export const returns = (text: string): Step => named(async () => text, `returns "${text}"`);
/** A step that throws Error(message). */
export const throws = (message: string): Step =>
  named(async () => {
    throw new Error(message);
  }, `throws Error("${message}")`);

function named(step: Step, name: string): Step {
  Object.defineProperty(step, "name", { value: name });
  return step;
}

/** makePlan from a table problem → plan. A problem that is not in the table gets one step that returns `makePlan got "<problem>"`. */
export function planTable(table: Array<[problem: string | null, plan: Step[]]>) {
  const makePlan = async (problem: string | null) => table.find(([p]) => p === problem)?.[1] ?? [returns(`makePlan got ${JSON.stringify(problem)}`)];
  Object.defineProperty(makePlan, "name", { value: table.map(([p, plan]) => `${JSON.stringify(p)} → [${plan.map((s) => s.name).join(", ")}]`).join("; ") });
  return makePlan;
}

/** makePlan whose every plan has one step that throws Error("no email (plan <N>)"), N = the number of the call. */
export function alwaysFails() {
  let calls = 0;
  const makePlan = async (_problem: string | null) => [throws(`no email (plan ${++calls})`)];
  Object.defineProperty(makePlan, "name", { value: 'every plan: [throws Error("no email (plan <N>)")]' });
  return makePlan;
}
