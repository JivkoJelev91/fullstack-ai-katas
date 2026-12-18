// Runs pickModel with the needs of the ticket. Run it: npm run try:work:7
import { tryIt } from "../../ai-basics/try-helpers";
import { MODEL_RESULTS } from "../shop-assistant/evals/model-results";
import { pickModel } from "../shop-assistant/model-choice";

await tryIt(async () => pickModel(MODEL_RESULTS, { minAccuracy: 0.9, maxP95Ms: 1000 })?.model ?? null, "claude-haiku-5-5 + prompt v2");
await tryIt(async () => pickModel(MODEL_RESULTS, { minAccuracy: 0.96, maxP95Ms: 1000 })?.model ?? null, null);
