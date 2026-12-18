// Runs your function with the example from task15.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:15   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { scoreByCategory } from "./task15";

const results = [
  { category: "billing", expected: "refund", actual: "refund" },
  { category: "billing", expected: "cancel", actual: "refund" },
  { category: "bug", expected: "crash", actual: "crash" },
];

await tryIt(() => scoreByCategory(results), { billing: 50, bug: 100 });
