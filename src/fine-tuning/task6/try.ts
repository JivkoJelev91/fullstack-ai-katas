// Runs your function with the example from task6.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:ft:6   (change the data below to try other cases)
import { tryIt } from "../../ai-basics/try-helpers";
import { splitExamples } from "./task6";

await tryIt(() => splitExamples(["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k"], 5), {
  train: ["a", "b", "c", "d", "f", "g", "h", "i", "k"],
  test: ["e", "j"],
});
