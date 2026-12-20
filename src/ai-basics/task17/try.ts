// Runs your function with the example from task17.md, without the tests. Only your console.log is shown.
// Run it: npm run try:basics:17   (change the data below to try other cases)
import { fakeLLM, tryIt } from "../try-helpers";
import { judge } from "./task17";

await tryIt(() => judge("Thank you!", "Be polite", fakeLLM("PASS")), { passed: true, reason: "" });
