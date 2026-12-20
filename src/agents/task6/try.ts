// Runs your function with the example from task6.md, without the tests. Only your console.log is shown.
// Run it: npm run try:agents:6   (change the data below to try other cases)
import { tryIt } from "../../ai-basics/try-helpers";
import { toolMessage } from "./task6";

await tryIt(() => toolMessage("call_7", "Order A1: shipped. Order B2: waiting. Order C3: lost.", 18), {
  role: "tool",
  toolCallId: "call_7",
  content: "Order A1: shipped.\n[cut: 35 more characters]",
});
await tryIt(() => toolMessage("call_1", { temperature: 21 }, 100), { role: "tool", toolCallId: "call_1", content: '{"temperature":21}' });
