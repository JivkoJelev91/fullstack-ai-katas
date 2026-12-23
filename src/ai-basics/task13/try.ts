// Runs your function with one example from task13.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:basics:13   Example 2: npm run try:basics:13 2   (for F5, change the number after tryExample)
// Like in the tests, the last answer comes only with the right messages; otherwise the model answers "the model got: ...".
import { fakeToolModelWhen, tryExample } from "../try-helpers";
import { runAgent } from "./task13";

const tools = { getWeather: async ({ city }: { city: string }) => ({ city, temperature: 21 }) };
// The model asks for getWeather of this city.
const call = (city: string) => ({ id: `call_${city}`, name: "getWeather", arguments: JSON.stringify({ city }) });
const wants = (city: string) => ({ content: "", toolCalls: [call(city)] });
const asked = (city: string) => ({ role: "assistant", content: "", toolCalls: [call(city)] });
const result = (city: string) => ({ role: "tool", toolCallId: `call_${city}`, content: JSON.stringify({ city, temperature: 21 }) });
const user = (content: string) => ({ role: "user", content });

// Only for the real model (npm run try:basics:13 1 real): it has to know which tools there are.
const specs = [{ name: "getWeather", description: "Get the weather in a city", parameters: { type: "object", properties: { city: { type: "string" } }, required: ["city"] } }];
const model = (...steps: Parameters<typeof fakeToolModelWhen>[0]) => fakeToolModelWhen(steps, specs);
const two = { content: "", toolCalls: [call("Sofia"), call("Varna")] };

await tryExample(1, {
  1: () => runAgent("Weather in Sofia?", model({ when: [user("Weather in Sofia?")], answer: wants("Sofia") }, { when: [user("Weather in Sofia?"), asked("Sofia"), result("Sofia")], answer: { content: "It is 21 degrees." } }), tools, 5),
  2: () => runAgent("Hi", model({ when: [user("Hi")], answer: { content: "Hello!" } }), tools, 5),
  3: () => runAgent("Sofia and Varna?", model(wants("Sofia"), wants("Varna"), { when: [user("Sofia and Varna?"), asked("Sofia"), result("Sofia"), asked("Varna"), result("Varna")], answer: { content: "Both are warm." } }), tools, 5),
  4: () => runAgent("Weather in Sofia?", model(wants("Sofia"), wants("Sofia"), wants("Sofia"), { content: "It is 21 degrees." }), tools, 3),
  5: () => runAgent("Weather in Sofia?", model(wants("Sofia"), wants("Sofia"), { content: "It is 21 degrees." }), tools, 3),
  6: () => runAgent("Weather?", model(two, { when: [user("Weather?"), { role: "assistant", ...two }, result("Sofia"), result("Varna")], answer: { content: "Done" } }), tools, 5),
});
