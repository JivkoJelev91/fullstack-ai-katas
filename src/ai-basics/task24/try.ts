// Runs your function with the example from task24.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:24   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { buildMessages } from "./task24";

const examples = [
  { input: "I love it", output: "positive" },
  { input: "It broke after a day", output: "negative" },
];

await tryIt(() => buildMessages("Answer with one word: positive or negative.", examples, "Best purchase this year"), [
  { role: "system", content: "Answer with one word: positive or negative." },
  { role: "user", content: "I love it" },
  { role: "assistant", content: "positive" },
  { role: "user", content: "It broke after a day" },
  { role: "assistant", content: "negative" },
  { role: "user", content: "Best purchase this year" },
]);
