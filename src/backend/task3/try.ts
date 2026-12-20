// Creates the tables and saves Example 1 from task3.md. Prints the table, or the database's error.
// Run it: F5 in task3.ts, or npm run try:backend:3   (change the row below to try other cases)
import { PGlite } from "@electric-sql/pglite";
import { createMessages, createUsers } from "./task3";

const db = await PGlite.create();
await db.exec(createUsers);
await db.exec("INSERT INTO users (id) VALUES ('u1')");
try {
  await db.exec(createMessages);
  await db.query("INSERT INTO messages (id, user_id, role, content) VALUES ($1, $2, $3, $4)", ["m1", "u1", "user", "Hi"]);
  await db.query("INSERT INTO messages (id, user_id, role, content) VALUES ($1, $2, $3, $4)", ["m2", "u1", "assistant", "Hello"]);
  console.log((await db.query("SELECT * FROM messages")).rows);
} catch (error) {
  console.log("error:", error instanceof Error ? error.message : error);
}
