// Runs your function with the example from task20.md, without the tests. Only your console.log is shown.
// Run it: npm run try:basics:20   (change the data below to try other cases)
import { tryIt } from "../try-helpers";
import { hideEmails } from "./task20";

await tryIt(() => hideEmails("Write to ann@x.com"), "Write to [EMAIL_1]");
