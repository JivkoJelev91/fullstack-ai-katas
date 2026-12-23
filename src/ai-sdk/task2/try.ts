// Runs your function with one example from task2.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:sdk:2   Example 2: npm run try:sdk:2 2   (for F5, change the number after tryExample)
import { sdkModel, text } from "../../../tests/support/mock-ai-sdk";
import { tryExample } from "../../ai-basics/try-helpers";
import { realSdkOr } from "../real-model";
import { readContact } from "./task2";

await tryExample(1, {
  1: () => readContact("Hi, I am Ana from Acme.", realSdkOr(sdkModel(text('{"name":"Ana","company":"Acme"}')))),
  2: () => readContact("Hi, I am Ana.", realSdkOr(sdkModel(text('{"name":"Ana"}')))),
  3: () => readContact("Boris here, from Globex.", realSdkOr(sdkModel(text('{"name":"Boris","company":"Globex"}')))),
  4: () => readContact("Who am I?", realSdkOr(sdkModel(text("not JSON")))),
});
