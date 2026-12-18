// Runs your function with the example from task7.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:7   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { cosineSimilarity } from "./task7";

await tryIt(() => cosineSimilarity([1, 0], [5, 0]), 1);
await tryIt(() => cosineSimilarity([3, 4], [4, 3]), 0.96);
await tryIt(() => cosineSimilarity([1, 0], [-1, 0]), -1);
await tryIt(() => cosineSimilarity([0, 0], [1, 2]), 0);
