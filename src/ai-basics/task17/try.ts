// Runs your function with the example from task17.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:17   (change the data below to try other cases)
import { fakeLLM, tryIt } from "../try-helpers";
import { judge } from "./task17";

await tryIt(() => judge("Thank you!", "Be polite", fakeLLM("PASS")), { passed: true, reason: "" });
await tryIt(() => judge("Go away", "Be polite", fakeLLM("FAIL: It is rude.")), { passed: false, reason: "It is rude." });
await tryIt(() => judge("Hi", "Be polite", fakeLLM("Looks good to me")), "throws an Error");
