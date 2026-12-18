// Runs your function with the example from task5.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:sdk:5   (change the data below to try other cases)
import { sdkModel, text } from "../../../tests/support/mock-ai-sdk";
import { tryIt } from "../../ai-basics/try-helpers";
import { chat } from "./task5";

const model = sdkModel(text("A city bike is 400 euros."));
const history = [
  { from: "me" as const, text: "Do you sell bikes?" },
  { from: "bot" as const, text: "Yes, city and mountain bikes." },
];

await tryIt(() => chat(model, history, "How much is a city bike?"), "A city bike is 400 euros.");
console.log("The model got:", JSON.stringify(model.doGenerateCalls[0]?.prompt, null, 2));
