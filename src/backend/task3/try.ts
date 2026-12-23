// Runs your SQL with one example from task3.md, without the tests. Only your console.log and the table are shown.
// Example 1: F5 or npm run try:backend:3   Example 2: npm run try:backend:3 2   (for F5, change the number after tryExample)
import { PGlite } from "@electric-sql/pglite";
import { tryExample } from "../../ai-basics/try-helpers";
import { createMessages, createUsers } from "./task3";

const db = await PGlite.create();
await db.exec(createUsers);
await db.exec("INSERT INTO users (id) VALUES ('u1')");
const insert = async (...row: Array<string | null>) => {
  await db.exec(createMessages);
  const sql = "INSERT INTO messages (id, user_id, role, content) VALUES ($1, $2, $3, $4)";
  await db.query(sql, ["m1", "u1", "user", "Hi"]);
  await db.query(sql, row);
  console.log("messages =", (await db.query("SELECT * FROM messages ORDER BY id")).rows);
};

await tryExample(1, {
  1: () => insert("m2", "u1", "assistant", "Hello"),
  2: () => insert("m2", "nobody", "user", "Hi"),
  3: () => insert("m2", "u1", "system", "Hi"),
  4: () => insert("m1", "u1", "user", "Hi"),
  5: () => insert("m2", "u1", "user", null),
});
