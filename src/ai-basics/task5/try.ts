// Runs your function with the example from task5.md, without the tests. Only your console.log is shown.
// Run it: npm run try:basics:5   (change the data below to try other cases)
import { fakeLLM, tryIt } from "../try-helpers";
import { askForTicket } from "./task5";

await tryIt(() => askForTicket("I was charged twice", fakeLLM("Sure!", '{"category":"billing","urgent":false}')), { category: "billing", urgent: false });
