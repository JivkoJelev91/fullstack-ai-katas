// Runs your function with the example from task13.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:13   (change the data below to try other cases)
import { fakeToolModel, tryIt } from "../try-helpers";
import { runAgent } from "./task13";

const tools = { getWeather: async ({ city }: { city: string }) => ({ city, temperature: 21 }) };
const model = fakeToolModel(
  { content: "", toolCalls: [{ id: "call_1", name: "getWeather", arguments: '{"city":"Sofia"}' }] },
  { content: "It is 21 degrees." },
);

await tryIt(() => runAgent("Weather in Sofia?", model, tools, 5), "It is 21 degrees.");
