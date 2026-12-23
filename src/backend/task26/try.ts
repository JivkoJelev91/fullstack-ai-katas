// Runs your function with one example from task26.md, without the tests. Shows your console.log and the table after the call.
// Example 1: F5 or npm run try:backend:26   Example 2: npm run try:backend:26 2   (for F5, change the number after tryExample)
import { PGlite } from "@electric-sql/pglite";
import { tryExample } from "../../ai-basics/try-helpers";
import { saveSetting } from "./task26";

const db = await PGlite.create();
await db.exec("CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)");

await tryExample(1, {
  1: () => saveSetting(db, "theme", "dark"),
  2: async () => (await db.exec("INSERT INTO settings VALUES ('theme', 'dark')"), saveSetting(db, "theme", "light")),
  3: async () => (await db.exec("INSERT INTO settings VALUES ('lang', 'en'), ('theme', 'dark')"), saveSetting(db, "lang", "bg")),
  4: async () => (await db.exec("INSERT INTO settings VALUES ('theme', 'dark')"), saveSetting(db, "name", "Ana's PC")),
});
console.log("settings =", (await db.query("SELECT key, value FROM settings ORDER BY key")).rows);
