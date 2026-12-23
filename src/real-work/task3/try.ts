// Repro of WORK-003: runs one example from task3.md, without the tests. Shows your console.log and OUTPUT.
// Example 1: F5 or npm run try:work:3   Example 2: npm run try:work:3 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { chatCost } from "../examples";
import { buildMessages, trimHistory } from "../shop-assistant/history";

/** A chat of n messages: m1 from the user, m2 from the assistant, and so on. */
const chat = (n: number) => Array.from({ length: n }, (_, i) => ({ role: i % 2 === 0 ? ("user" as const) : ("assistant" as const), content: `m${i + 1}` }));

const show = async (result: unknown) => console.log("OUTPUT:", await result);

await tryExample(1, {
  1: () => show(trimHistory(chat(6), 3)),
  2: () => show(buildMessages("Be short.", chat(12), "new?")),
  3: () => show(chatCost()),
});
