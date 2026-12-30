// Runs your function with one example from task5.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:agents:5   Example 2: npm run try:agents:5 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { isRepeat } from "./task5";

await tryExample(1, {
  1: () => isRepeat([{ id: "1", name: "getWeather", arguments: "{\"city\":\"Sofia\",\"day\":1}" }], { id: "2", name: "getWeather", arguments: "{ \"day\": 1, \"city\": \"Sofia\" }" }),
  2: () => isRepeat([{ id: "1", name: "getWeather", arguments: "{\"city\":\"Sofia\",\"day\":1}" }], { id: "2", name: "getWeather", arguments: "{\"city\":\"Varna\",\"day\":1}" }),
  3: () => isRepeat([{ id: "1", name: "getWeather", arguments: "{\"city\":\"Sofia\",\"day\":1}" }], { id: "2", name: "getForecast", arguments: "{\"city\":\"Sofia\",\"day\":1}" }),
  4: () => isRepeat([{ id: "1", name: "getWeather", arguments: "{\"city\":\"Sofia\",\"day\":1}" }], { id: "2", name: "getWeather", arguments: "{\"city\":\"Sofia\",\"day\":\"1\"}" }),
  5: () => isRepeat([{ id: "1", name: "find", arguments: "{\"where\":{\"a\":1,\"b\":2}}" }], { id: "2", name: "find", arguments: "{\"where\":{\"b\":2,\"a\":1}}" }),
  6: () => isRepeat([{ id: "1", name: "getWeather", arguments: "{city: Sofia" }], { id: "2", name: "getWeather", arguments: "{city: Sofia" }),
  7: () => isRepeat([{ id: "1", name: "find", arguments: "{\"where\":{\"a\":1,\"b\":2}}" }], { id: "2", name: "find", arguments: "{\"where\":{\"b\":3,\"a\":1}}" }),
  8: () => isRepeat([{ id: "1", name: "sum", arguments: "{\"numbers\":[1,2]}" }], { id: "2", name: "sum", arguments: "{\"numbers\":[2,1]}" }),
});
