// Runs your function with the example from task7.md, without the tests. Only your console.log is shown.
// Run it: npm run try:basics:7   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { cosineSimilarity } from "./task7";

await tryIt(() => cosineSimilarity([3, 4], [4, 3]));
