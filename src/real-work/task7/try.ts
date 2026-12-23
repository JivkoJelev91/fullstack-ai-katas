// Repro of WORK-007: runs one example from task7.md, without the tests. Shows your console.log and OUTPUT.
// Example 1: F5 or npm run try:work:7   Example 2: npm run try:work:7 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { MODEL_RESULTS } from "../shop-assistant/evals/model-results";
import { pickModel } from "../shop-assistant/model-choice";

const show = async (result: unknown) => console.log("OUTPUT:", await result);

await tryExample(1, {
  1: () => show(pickModel(MODEL_RESULTS, { minAccuracy: 0.9, maxP95Ms: 1000 })),
  2: () => show(pickModel(MODEL_RESULTS, { minAccuracy: 0.8, maxP95Ms: 3000 })),
  3: () => show(pickModel(MODEL_RESULTS, { minAccuracy: 0.94, maxP95Ms: 3000 })),
  4: () => show(pickModel(MODEL_RESULTS, { minAccuracy: 0.85, maxP95Ms: 310 })),
  5: () => show(pickModel(MODEL_RESULTS, { minAccuracy: 0.97, maxP95Ms: 2600 })),
  6: () => show(pickModel(MODEL_RESULTS, { minAccuracy: 0.96, maxP95Ms: 1000 })),
});
