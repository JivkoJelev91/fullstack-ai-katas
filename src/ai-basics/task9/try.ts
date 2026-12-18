// Runs your function with the example from task9.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:9   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { splitText } from "./task9";

await tryIt(() => splitText("a b c d", 2, 0), ["a b", "c d"]);
await tryIt(() => splitText("a b c d e f", 3, 1), ["a b c", "c d e", "e f"]);
await tryIt(() => splitText("a b", 5, 1), ["a b"]);
