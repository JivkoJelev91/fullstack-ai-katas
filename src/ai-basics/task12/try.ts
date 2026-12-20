// Runs your function with the example from task12.md, without the tests. Only your console.log is shown.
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
