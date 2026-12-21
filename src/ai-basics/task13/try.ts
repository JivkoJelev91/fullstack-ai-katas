// Runs your function with one example from task13.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:13   Example 2: npm run try:basics:13 2   (for F5, change the number after tryExample)
import { fakeToolModel, tryExample } from "../try-helpers";
import { runAgent } from "./task13";

const tools = { getWeather: async ({ city }: { city: string }) => ({ city, temperature: 21 }) };
// The model asks for getWeather of this city.
const weather = (city: string) => ({ content: "", toolCalls: [{ id: `call_${city}`, name: "getWeather", arguments: JSON.stringify({ city }) }] });

await tryExample(1, {
  1: () => runAgent("Weather in Sofia?", fakeToolModel(weather("Sofia"), { content: "It is 21 degrees." }), tools, 5),
  2: () => runAgent("Hi", fakeToolModel({ content: "Hello!" }), tools, 5),
  3: () => runAgent("Sofia and Varna?", fakeToolModel(weather("Sofia"), weather("Varna"), { content: "Both are warm." }), tools, 5),
  4: () => runAgent("Weather in Sofia?", fakeToolModel(weather("Sofia")), tools, 3),
});
