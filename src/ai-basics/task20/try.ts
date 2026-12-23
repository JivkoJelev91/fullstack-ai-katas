// Runs your function with one example from task20.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:basics:20   Example 2: npm run try:basics:20 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { hideEmails } from "./task20";

await tryExample(1, {
  1: () => hideEmails("Write to ann@x.com"),
  2: () => hideEmails("ann@x.com, bob@x.com, ann@x.com"),
  3: () => hideEmails("No emails here"),
  4: () => hideEmails("a@x.com b@x.com c@x.com"),
  5: () => hideEmails("a@x.com b@x.com b@x.com a@x.com"),
});
