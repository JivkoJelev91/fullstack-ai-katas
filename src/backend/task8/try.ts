// Runs your functions with one example from task8.md, without the tests. Only your console.log is shown (and the error, if one is thrown).
// Example 1: F5 or npm run try:backend:8   Example 2: npm run try:backend:8 2   (for F5, change the number after tryExample)
import { tryExample } from "../../ai-basics/try-helpers";
import { signToken, verifyToken } from "./task8";

const T1 = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1MSIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0";
const FORGED = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.YGRw0_g4RwwhHHTpgRL2uVH1g2WdAIPnkxIqbysE3F0";
const NONE = "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJhZG1pbiIsImVtYWlsIjoiYW5hQGV4YW1wbGUuY29tIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjkyMDB9.CprpeHnmgKmjJyDNs0f1wWauAoihY7tOg-93XdVQ2Ms";

await tryExample(1, {
  1: () => signToken({ sub: "u1", email: "ana@example.com" }, "s3cret", { expiresInSeconds: 3600, now: 1767225600000 }),
  2: () => verifyToken(T1, "s3cret", 1767225600000),
  3: () => verifyToken(T1, "another-secret", 1767225600000),
  4: () => verifyToken(T1, "s3cret", 1767229200000),
  5: () => verifyToken(T1, "s3cret", 1767229199000),
  6: () => verifyToken(FORGED, "s3cret", 1767225600000),
  7: () => verifyToken(NONE, "s3cret", 1767225600000),
  8: () => verifyToken("a.b.c", "s3cret", 1767225600000),
  9: () => verifyToken("abc", "s3cret", 1767225600000),
});
