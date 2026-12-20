// Runs your function with the example from task5.md, without the tests. Only your console.log is shown.
// Run it: npm run try:agents:5   (change the data below to try other cases)
import { tryIt } from "../../ai-basics/try-helpers";
import { isRepeat } from "./task5";

const previous = [{ id: "1", name: "getWeather", arguments: '{"city":"Sofia","day":1}' }];

await tryIt(() => isRepeat(previous, { id: "2", name: "getWeather", arguments: '{ "day": 1, "city": "Sofia" }' }), true);
