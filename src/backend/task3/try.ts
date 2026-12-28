// Runs your function with one example from task3.md, without the tests. Only your console.log is shown (and the error, if it throws).
// Example 1: F5 or npm run try:backend:3   Example 2: npm run try:backend:3 2   (for F5, change the number after tryExample)
import { PGlite } from "@electric-sql/pglite";
import { tryExample } from "../../ai-basics/try-helpers";
import { saveMessages } from "./task3";

const db = await PGlite.create();
await db.exec("CREATE TABLE users (id TEXT PRIMARY KEY); INSERT INTO users (id) VALUES ('u1')");

await tryExample(1, {
  1: () =>
    saveMessages(db, [
      { id: "m1", user_id: "u1", role: "user", content: "Hi" },
      { id: "m2", user_id: "u1", role: "assistant", content: "Hello" },
    ]),
  2: () => saveMessages(db, [{ id: "m1", user_id: "nobody", role: "user", content: "Where is my order?" }]),
  3: () => saveMessages(db, [{ id: "m1", user_id: "u1", role: "system", content: "Be short" }]),
  4: () =>
    saveMessages(db, [
      { id: "m1", user_id: "u1", role: "user", content: "Good morning" },
      { id: "m1", user_id: "u1", role: "user", content: "Good night" },
    ]),
  5: () => saveMessages(db, [{ id: "m1", user_id: "u1", role: "assistant", content: null }]),
});
