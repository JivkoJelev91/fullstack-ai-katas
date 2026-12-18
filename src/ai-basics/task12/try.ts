// Runs your function with the example from task12.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:12   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { runTool } from "./task12";

const tools = {
  getWeather: async ({ city }: { city: string }) => {
    if (city !== "Sofia") throw new Error(`No data for ${city}`);
    return { temperature: 21 };
  },
};

await tryIt(() => runTool({ id: "call_1", name: "getWeather", arguments: '{"city":"Sofia"}' }, tools), { role: "tool", toolCallId: "call_1", content: '{"temperature":21}' });
await tryIt(() => runTool({ id: "call_2", name: "getStock", arguments: "{}" }, tools), { role: "tool", toolCallId: "call_2", content: "Unknown tool: getStock" });
await tryIt(() => runTool({ id: "call_3", name: "getWeather", arguments: '{"city":"Mars"}' }, tools), { role: "tool", toolCallId: "call_3", content: "Error: No data for Mars" });
