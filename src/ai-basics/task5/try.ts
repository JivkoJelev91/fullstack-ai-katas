// Runs your function with the example from task5.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:5   (change the data below to try other cases)
import { fakeLLM, tryIt } from "../try-helpers";
import { askForTicket } from "./task5";

await tryIt(() => askForTicket("The app crashes", fakeLLM('{"category":"bug","urgent":true}')), { category: "bug", urgent: true });
await tryIt(() => askForTicket("The app crashes", fakeLLM("Sure!", '{"category":"bug","urgent":true}')), { category: "bug", urgent: true });
await tryIt(() => askForTicket("The app crashes", fakeLLM("Sure!", "Sorry!")), "throws an Error");
