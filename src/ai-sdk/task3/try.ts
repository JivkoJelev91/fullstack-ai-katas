// Runs your function with one example from task3.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:sdk:3   Example 2: npm run try:sdk:3 2   (for F5, change the number after tryExample)
import { fromToolResult, sdkModel, text, toolCall } from "../../../tests/support/mock-ai-sdk";
import { tryExample } from "../../ai-basics/try-helpers";
import { realSdkOr } from "../real-model";
import { askAboutOrder } from "./task3";

const orders: Record<string, { status: string }> = { A1: { status: "shipped" }, B2: { status: "lost" } };
const findOrder = async (orderId: string) => orders[orderId] ?? { status: `no order ${orderId}` };
// Step 1: asks for getOrder; step 2: writes what the tool returned.
const asksFor = (orderId: string) => realSdkOr(sdkModel(toolCall("getOrder", { orderId }), fromToolResult((order) => `It is ${order?.status}.`)));

await tryExample(1, {
  1: () => askAboutOrder("Where is order A1?", asksFor("A1"), findOrder),
  2: () => askAboutOrder("Where is order B2?", asksFor("B2"), findOrder),
  3: () => askAboutOrder("Hi", realSdkOr(sdkModel(text("Hello!"))), findOrder),
  4: () => askAboutOrder("Loop", realSdkOr(sdkModel((_options, step) => toolCall("getOrder", { orderId: "A1" }, `step ${step}`))), findOrder),
});
