// Runs your function with the example from task6.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:sdk:6   (change the data below to try other cases)
import { sdkModel, text, toolCall } from "../../../tests/support/mock-ai-sdk";
import { tryIt } from "../../ai-basics/try-helpers";
import { askWithReport } from "./task6";

const model = sdkModel(toolCall("getOrder", { orderId: "A1" }), text("It is shipped."));
const findOrder = async (orderId: string) => {
  console.log(`(findOrder got ${JSON.stringify(orderId)})`);
  return { status: "shipped" };
};

await tryIt(() => askWithReport("Where is order A1?", model, findOrder), { text: "It is shipped.", steps: 2, toolsUsed: ["getOrder"], totalTokens: 30 });
