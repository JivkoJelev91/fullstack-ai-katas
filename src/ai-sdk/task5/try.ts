// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:sdk:5   Example 2: npm run try:sdk:5 2   (for F5, change the number after tryExample)
import { sdkModel, text } from "../../../tests/support/mock-ai-sdk";
import { tryExample } from "../../ai-basics/try-helpers";
import { chat } from "./task5";

const model = sdkModel(text("A city bike is 400 euros."));
const history = [
  { from: "me" as const, text: "Do you sell bikes?" },
  { from: "bot" as const, text: "Yes, city and mountain bikes." },
];

await tryExample(1, {
  1: () => chat(model, history, "How much is a city bike?"),
  2: () => chat(model, [], "How much is a city bike?"),
});
console.log("The model got:", JSON.stringify(model.doGenerateCalls[0]?.prompt, null, 2));
