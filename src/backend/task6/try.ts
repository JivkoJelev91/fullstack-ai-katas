// Runs your function once, with Example 1 from task6.md: your console.log, then the table.
// Run it: F5 in task6.ts, or npm run try:backend:6
import { PGlite } from "@electric-sql/pglite";
import { tryIt } from "../../ai-basics/try-helpers";
import { saveExchange } from "./task6";

const db = await PGlite.create();
await db.exec("CREATE TABLE messages (id SERIAL PRIMARY KEY, role TEXT NOT NULL, content TEXT NOT NULL)");
await tryIt(() => saveExchange(db, "Hi", "Hello!"));
console.log("table:", (await db.query("SELECT role, content FROM messages ORDER BY id")).rows);
