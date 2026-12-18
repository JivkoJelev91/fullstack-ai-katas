// Runs your function with the example from task18.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:18   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { recallAt } from "./task18";

await tryIt(() => recallAt(["a", "b", "c", "d"], ["a", "d"], 4), 1);
await tryIt(() => recallAt(["a", "b", "c", "d"], ["a", "d"], 2), 0.5);
await tryIt(() => recallAt(["a", "b"], ["x"], 2), 0);
