// Runs your function with the example from task9.md, without the tests. Only your console.log is shown.
// Run it: npm run try:basics:9   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { splitText } from "./task9";

await tryIt(() => splitText("a b c d e f", 3, 1));
