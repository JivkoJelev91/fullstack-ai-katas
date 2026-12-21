// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:agents:5   Example 2: npm run try:agents:5 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { isRepeat } from "./task5";

const previous = [{ id: "1", name: "getWeather", arguments: '{"city":"Sofia","day":1}' }];

await tryExample(1, {
  1: () => isRepeat(previous, { id: "2", name: "getWeather", arguments: '{ "day": 1, "city": "Sofia" }' }),
  2: () => isRepeat(previous, { id: "2", name: "getWeather", arguments: '{"city":"Varna","day":1}' }),
  3: () => isRepeat(previous, { id: "2", name: "getForecast", arguments: '{"city":"Sofia","day":1}' }),
  4: () => isRepeat([], { id: "2", name: "getWeather", arguments: '{"city":"Sofia","day":1}' }),
});
