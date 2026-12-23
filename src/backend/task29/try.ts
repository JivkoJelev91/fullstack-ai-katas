// Runs your function with one example from task29.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:29   Example 2: npm run try:backend:29 2   (for F5, change the number after tryExample)
import { PGlite } from "@electric-sql/pglite";
import { tryExample } from "../../ai-basics/try-helpers";
import { lastMessages } from "./task29";

const db = await PGlite.create();
await db.exec("CREATE TABLE messages (id SERIAL PRIMARY KEY, chat_id TEXT NOT NULL, content TEXT NOT NULL, sent_at TIMESTAMP NOT NULL)");
const fill = (values: string) => db.exec(`INSERT INTO messages (chat_id, content, sent_at) VALUES ${values}`);

await tryExample(1, {
  1: async () => {
    await fill(`('work', 'Meeting at 10?', '2026-12-01 09:00:00'), ('home', 'Buy bread', '2026-12-01 12:00:00'),
      ('work', 'Yes, see you', '2026-12-01 09:05:00'), ('trip', 'Tickets are booked', '2026-11-20 18:00:00'),
      ('home', 'And milk', '2026-12-01 12:00:00')`);
    return lastMessages(db);
  },
  2: () => lastMessages(db),
  3: async () => {
    await fill(`('a', 'first', '2026-06-01 10:00:00'), ('a', 'second', '2026-06-01 10:00:00'), ('a', 'third', '2026-06-01 10:00:00')`);
    return lastMessages(db);
  },
  4: async () => {
    await fill(`('zoo', 'z', '2026-01-03 00:00:00'), ('apple', 'a2', '2026-01-04 00:00:00'),
      ('mango', 'm', '2026-01-02 00:00:00'), ('apple', 'a', '2026-01-01 00:00:00')`);
    return lastMessages(db);
  },
});
