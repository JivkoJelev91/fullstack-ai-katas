// Runs your function with one example from task29.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:29   Example 2: npm run try:basics:29 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { askAll } from "./task29";

/** A fake model. answers: question → [answer or Error, ms]. max: the most requests at once. lastSend: after this many ms a new question is too late. */
function makeAsk(answers: Record<string, [answer: string | Error, ms: number]>, max: number, lastSend = Infinity) {
  let running = 0;
  let start: number | undefined;
  return async function model(question: string): Promise<string> {
    start ??= Date.now();
    if (running >= max) throw new Error("429 Too Many Requests");
    if (Date.now() - start > lastSend) throw new Error("Too slow");
    running++;
    const [answer, ms] = answers[question] ?? [new Error(`Unknown question: ${question}`), 0];
    await new Promise((resolve) => setTimeout(resolve, ms));
    running--;
    if (answer instanceof Error) throw answer;
    return answer;
  };
}

await tryExample(1, {
  1: () =>
    askAll(
      makeAsk({ "Capital of Japan?": ["Tokyo", 60], "Capital of Egypt?": ["Cairo", 40], "Capital of Cuba?": ["Havana", 20], "Capital of Norway?": ["Oslo", 20] }, 3),
      ["Capital of Japan?", "Capital of Egypt?", "Capital of Cuba?", "Capital of Norway?"],
      3,
    ),
  2: () =>
    askAll(
      makeAsk({ "Capital of France?": ["Paris", 100], "Capital of Italy?": ["Rome", 100], "Capital of Spain?": ["Madrid", 100], "Capital of Greece?": ["Athens", 100] }, 2, 200),
      ["Capital of France?", "Capital of Italy?", "Capital of Spain?", "Capital of Greece?"],
      2,
    ),
  3: () =>
    askAll(
      makeAsk({ "Capital of Peru?": ["Lima", 20], "Capital of Chile?": [new Error("500 Server Error"), 0] }, 2),
      ["Capital of Peru?", "Capital of Chile?"],
      2,
    ),
});
