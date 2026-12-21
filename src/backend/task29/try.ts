// Runs your function with one example from task29.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:29   Example 2: npm run try:backend:29 2   (for F5, change the number after tryExample)
import { PGlite } from "@electric-sql/pglite";
import { tryExample } from "../../ai-basics/try-helpers";
import { lastMessages } from "./task29";

const db = await PGlite.create();
await db.exec(`
  CREATE TABLE messages (id SERIAL PRIMARY KEY, chat_id TEXT NOT NULL, content TEXT NOT NULL, sent_at TIMESTAMP NOT NULL);
  INSERT INTO messages (chat_id, content, sent_at) VALUES
    ('work', 'Meeting at 10?', '2026-12-01 09:00:00'),
    ('home', 'Buy bread', '2026-12-01 12:00:00'),
    ('work', 'Yes, see you', '2026-12-01 09:05:00'),
    ('trip', 'Tickets are booked', '2026-11-20 18:00:00'),
    ('home', 'And milk', '2026-12-01 12:00:00');
`);

await tryExample(1, {
  1: () => lastMessages(db),
  2: async () => (await db.exec("DELETE FROM messages"), lastMessages(db)),
});
