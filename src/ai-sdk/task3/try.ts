// Runs your function once, with the example from task3.md. Only your console.log is shown.
// Run it: F5 in task3.ts, or npm run try:sdk:3   (change the data below to try other cases)
import { sdkModel, text, toolCall } from "../../../tests/support/mock-ai-sdk";
import { tryIt } from "../../ai-basics/try-helpers";
import { realSdkOr } from "../real-model";
import { askAboutOrder } from "./task3";

const model = realSdkOr(sdkModel(toolCall("getOrder", { orderId: "A1" }), text("It is shipped.")));
await tryIt(() => askAboutOrder("Where is order A1?", model, async () => ({ status: "shipped" })));
