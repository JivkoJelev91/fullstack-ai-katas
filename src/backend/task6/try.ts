// Runs your function with one example from task6.md, without the tests. Shows your console.log and the table after the call.
// Example 1: F5 or npm run try:backend:6   Example 2: npm run try:backend:6 2   (for F5, change the number after tryExample)
import { PGlite } from "@electric-sql/pglite";
import { tryExample } from "../../ai-basics/try-helpers";
import { saveExchange } from "./task6";

const db = await PGlite.create();
await db.exec("CREATE TABLE messages (id SERIAL PRIMARY KEY, role TEXT NOT NULL, content TEXT NOT NULL)");
const fillHiHello = () => db.exec("INSERT INTO messages (role, content) VALUES ('user', 'Hi'), ('assistant', 'Hello!')");

await tryExample(1, {
  1: () => saveExchange(db, "Hi", "Hello!"),
  2: async () => {
    await fillHiHello();
    // The first call throws, so the example calls again.
    await saveExchange(db, "Where?", null).catch(() => saveExchange(db, "Where?", "In Sofia"));
  },
  3: async () => (await fillHiHello(), saveExchange(db, "It's fine?", 'He said "yes"')),
});
console.log("messages =", (await db.query("SELECT role, content FROM messages ORDER BY id")).rows);
