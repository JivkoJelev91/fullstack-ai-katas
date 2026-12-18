// Runs your function with the example from task6.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:agents:6   (change the data below to try other cases)
import { tryIt } from "../../ai-basics/try-helpers";
import { toolMessage } from "./task6";

await tryIt(() => toolMessage("call_7", "Order A1: shipped. Order B2: waiting. Order C3: lost.", 18), {
  role: "tool",
  toolCallId: "call_7",
  content: "Order A1: shipped.\n[cut: 35 more characters]",
});
await tryIt(() => toolMessage("call_1", { temperature: 21 }, 100), { role: "tool", toolCallId: "call_1", content: '{"temperature":21}' });
await tryIt(() => toolMessage("call_2", [1, 2, 3, 4, 5], 5), { role: "tool", toolCallId: "call_2", content: "[1,2,\n[cut: 6 more characters]" });
