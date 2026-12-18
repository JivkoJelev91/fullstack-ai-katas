// Runs your function with the example from task4.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:4   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { readTicket } from "./task4";

await tryIt(() => readTicket('{"category":"bug","urgent":true}'), { category: "bug", urgent: true });
await tryIt(() => readTicket('```json\n{"category":"billing","urgent":false}\n```'), { category: "billing", urgent: false });
await tryIt(() => readTicket("I can't help with that"), null);
await tryIt(() => readTicket('{"category":"bug","urgent":true,"note":"crash"}'), { category: "bug", urgent: true });
