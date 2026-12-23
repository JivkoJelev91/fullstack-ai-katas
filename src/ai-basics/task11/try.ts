// Runs your function with one example from task11.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:11   Example 2: npm run try:basics:11 2   (for F5, change the number after tryExample)
// The fake model answers only to the right message, like in the tests; any other message → "the model got: ...".
import { fakeLLM, fakeLLMWhen, tryExample } from "../try-helpers";
import { answerFromSources } from "./task11";

await tryExample(1, {
  1: () => answerFromSources("How long do refunds take?", ["Refunds take 5 days.", "Refunds are free."], fakeLLMWhen([{ role: "user", content: "[1] Refunds take 5 days.\n[2] Refunds are free.\n\nQuestion: How long do refunds take?" }], "5 days [1]")),
  2: () => answerFromSources("How long do refunds take?", [], fakeLLM("5 days [1]")),
  3: () => answerFromSources("Is shipping free?", ["Shipping is free over 50 EUR."], fakeLLMWhen([{ role: "user", content: "[1] Shipping is free over 50 EUR.\n\nQuestion: Is shipping free?" }], "Yes, over 50 EUR [1]")),
  4: () => answerFromSources("Where is the office?", ["The office is in Sofia.", "It opens at 9.", "Parking is free."], fakeLLMWhen([{ role: "user", content: "[1] The office is in Sofia.\n[2] It opens at 9.\n[3] Parking is free.\n\nQuestion: Where is the office?" }], "In Sofia [1]")),
});
