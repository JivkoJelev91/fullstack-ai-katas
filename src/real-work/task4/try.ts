// Repro of WORK-004: runs one example from task4.md, without the tests. Shows your console.log and OUTPUT.
// Example 1: F5 or npm run try:work:4   Example 2: npm run try:work:4 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { classify, parseCategory } from "../shop-assistant/classifier";
import { classifierScore } from "../shop-assistant/evals/classifier-cases";

/** A model that always gives this answer. */
const says = (text: string) => ({ complete: async () => ({ text, stopReason: "end" as const, usage: { inputTokens: 40, outputTokens: 3 } }) });

const show = async (result: unknown) => console.log("OUTPUT:", await result);

await tryExample(1, {
  1: () => show(parseCategory("Category: billing")),
  2: () => show([parseCategory("SHIPPING"), parseCategory(" returns \n"), parseCategory("Billing.")]),
  3: () => show([parseCategory("Returns."), parseCategory("I am not sure"), parseCategory(""), parseCategory("not billing")]),
  4: () => show(classify(says("Category: Returns.\n"), "How do I send back the shoes?")),
  5: () => show(classifierScore(parseCategory)),
});
