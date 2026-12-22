// Runs your function with one example from task6.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:sdk:6   Example 2: npm run try:sdk:6 2   (for F5, change the number after tryExample)
import { sdkModel, text, toolCall } from "../../../tests/support/mock-ai-sdk";
import { tryExample } from "../../ai-basics/try-helpers";
import { realSdkOr } from "../real-model";
import { askWithReport } from "./task6";

const model = realSdkOr(sdkModel(toolCall("getOrder", { orderId: "A1" }), text("It is shipped.")));
const findOrder = async (_orderId: string) => ({ status: "shipped" });

await tryExample(1, {
  1: () => askWithReport("Where is order A1?", model, findOrder),
  2: () => askWithReport("Hi", realSdkOr(sdkModel(text("Hello!"))), findOrder),
});
