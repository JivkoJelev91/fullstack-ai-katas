// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:sdk:5   Example 2: npm run try:sdk:5 2   (for F5, change the number after tryExample)
import { sdkModel, text } from "../../../tests/support/mock-ai-sdk";
import { tryExample } from "../../ai-basics/try-helpers";
import { realSdkOr } from "../real-model";
import { chat } from "./task5";

// Example 1: the model answers "A city bike is 400 euros."; Example 2: it answers "Hello!"
const model = realSdkOr(sdkModel(text("A city bike is 400 euros.")));
const model2 = realSdkOr(sdkModel(text("Hello!")));
const history = [
  { from: "me" as const, text: "Do you sell bikes?" },
  { from: "bot" as const, text: "Yes, city and mountain bikes." },
];

await tryExample(1, {
  1: () => chat(model, history, "How much is a city bike?"),
  2: () => chat(model2, [], "Hi"),
});
const used = model.doGenerateCalls.length ? model : model2;
console.log("The model got:", JSON.stringify(used.doGenerateCalls[0]?.prompt, null, 2));
