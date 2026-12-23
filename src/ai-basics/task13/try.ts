// Runs your function with one example from task13.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:13   Example 2: npm run try:basics:13 2   (for F5, change the number after tryExample)
import { fakeToolModel, realToolsOr, tryExample } from "../try-helpers";
import { runAgent } from "./task13";

const tools = { getWeather: async ({ city }: { city: string }) => ({ city, temperature: 21 }) };
// The model asks for getWeather of this city.
const weather = (city: string) => ({ content: "", toolCalls: [{ id: `call_${city}`, name: "getWeather", arguments: JSON.stringify({ city }) }] });

// Only for the real model: it has to know which tools there are.
const specs = [{ name: "getWeather", description: "Get the weather in a city", parameters: { type: "object", properties: { city: { type: "string" } }, required: ["city"] } }];
const model = (...answers: Parameters<typeof fakeToolModel>) => realToolsOr(fakeToolModel(...answers), specs);

await tryExample(1, {
  1: () => runAgent("Weather in Sofia?", model(weather("Sofia"), { content: "It is 21 degrees." }), tools, 5),
  2: () => runAgent("Hi", model({ content: "Hello!" }), tools, 5),
  3: () => runAgent("Sofia and Varna?", model(weather("Sofia"), weather("Varna"), { content: "Both are warm." }), tools, 5),
  4: () => runAgent("Weather in Sofia?", model(weather("Sofia"), weather("Sofia"), weather("Sofia"), { content: "It is 21 degrees." }), tools, 3),
  5: () => runAgent("Weather in Sofia?", model(weather("Sofia"), weather("Sofia"), { content: "It is 21 degrees." }), tools, 3),
});
