// Runs your function with the example from task4.md, without the tests. Only your console.log is shown.
// Run it: npm run try:basics:4   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { readTicket } from "./task4";

await tryIt(() => readTicket('{"category":"bug","urgent":true}'), { category: "bug", urgent: true });
