// Runs your function with the example from task11.md, without the tests. Only your console.log is shown.
// Run it: npm run try:basics:11   (change the data below to try other cases)
import { fakeLLM, tryIt } from "../try-helpers";
import { answerFromSources } from "./task11";

const sources = ["Refunds take 5 days.", "Refunds are free."];

await tryIt(() => answerFromSources("How long do refunds take?", sources, fakeLLM("5 days [1]")), "5 days [1]");
