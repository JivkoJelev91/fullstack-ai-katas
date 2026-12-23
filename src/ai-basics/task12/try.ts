// Runs your function with one example from task12.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:12   Example 2: npm run try:basics:12 2   (for F5, change the number after tryExample)
import { tryExample } from "../try-helpers";
import { runTool } from "./task12";

const tools = {
  getWeather: async ({ city }: { city: string }) => {
    if (city !== "Sofia") throw new Error(`No data for ${city}`);
    return { temperature: 21 };
  },
};

await tryExample(1, {
  1: () => runTool({ id: "call_1", name: "getWeather", arguments: '{"city":"Sofia"}' }, tools),
  2: () => runTool({ id: "call_2", name: "getStock", arguments: "{}" }, tools),
  3: () => runTool({ id: "call_3", name: "getWeather", arguments: '{"city":"Mars"}' }, tools),
  4: () => runTool({ id: "call_4", name: "getStatus", arguments: "{}" }, { getStatus: async () => "ok" }),
  5: () => runTool({ id: "call_5", name: "getTags", arguments: '{"post":7}' }, { getTags: async ({ post }: { post: number }) => (post === 7 ? ["ai", "ts"] : []) }),
});
