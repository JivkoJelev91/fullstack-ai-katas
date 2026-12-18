// Runs your function with the example from task20.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:basics:20   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { hideEmails } from "./task20";

await tryIt(() => hideEmails("Write to ann@x.com"), "Write to [EMAIL_1]");
await tryIt(() => hideEmails("ann@x.com, bob@x.com, ann@x.com"), "[EMAIL_1], [EMAIL_2], [EMAIL_1]");
await tryIt(() => hideEmails("No emails here"), "No emails here");
