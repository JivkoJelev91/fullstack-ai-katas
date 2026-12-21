// Runs your function with one example from task6.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:6   Example 2: npm run try:basics:6 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { collectStream } from "./task6";

async function* pieces(...texts: string[]) {
  yield* texts;
}
const onText = (text: string) => console.log(`onText(${JSON.stringify(text)})`);

await tryExample(1, {
  1: () => collectStream(pieces("Hel", "lo", "!"), onText),
  2: () => collectStream(pieces("a", "", "b"), onText),
  3: () => collectStream(pieces(), onText),
});
