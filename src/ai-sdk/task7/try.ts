// Runs your function with one example from task7.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:sdk:7   Example 2: npm run try:sdk:7 2   (for F5, change the number after tryExample)
import { sdkModel, text } from "../../../tests/support/mock-ai-sdk";
import { tryExample } from "../../ai-basics/try-helpers";
import { realSdkOr } from "../real-model";
import { answer, createModels } from "./task7";

const models = () => createModels(realSdkOr(sdkModel(text("In 2 days."))), realSdkOr(sdkModel(text("Here is a full answer."))));

await tryExample(1, {
  1: () => answer(models(), "Where is my order?"),
  2: () => answer(models(), "a".repeat(100)),
  3: () => answer(models(), "a".repeat(101)),
});
