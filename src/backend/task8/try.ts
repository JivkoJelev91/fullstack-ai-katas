// Runs your function with one example from task8.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:backend:8   Example 2: npm run try:backend:8 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { signToken } from "./task8";

await tryExample(1, {
  1: () => signToken({ sub: "u1", email: "ana@example.com" }, "s3cret", 3600, 1767225600000),
  2: () => signToken({ sub: "u2", email: "bob@example.com" }, "s3cret", 900, 1767225600999),
  3: () => signToken({ sub: "u1", email: "ana@example.com" }, "another-secret", 3600, 1767225600000),
});
