// Runs your function with one example from task28.md, without the tests. Only your console.log is shown.
// Example 1: F5 or npm run try:backend:28   Example 2: npm run try:backend:28 2   (for F5, change the number after tryExample)
import { PGlite } from "@electric-sql/pglite";
import { tryExample } from "../../ai-basics/try-helpers";
import { messagesPerDay } from "./task28";

const db = await PGlite.create();
await db.exec(`
  CREATE TABLE messages (id SERIAL PRIMARY KEY, chat_id TEXT NOT NULL, content TEXT NOT NULL, sent_at TIMESTAMP NOT NULL);
  INSERT INTO messages (chat_id, content, sent_at) VALUES
    ('c1', 'Hi', '2026-12-01 09:15:00'),
    ('c1', 'Are you there?', '2026-12-01 23:59:00'),
    ('c2', 'Other chat', '2026-12-01 10:00:00'),
    ('c1', 'Thanks!', '2026-12-03 08:00:00'),
    ('c1', 'Bye', '2026-12-03 08:01:00'),
    ('c1', 'One more', '2026-12-03 20:00:00');
`);

await tryExample(1, {
  1: () => messagesPerDay(db, "c1"),
  2: () => messagesPerDay(db, "c2"),
  3: () => messagesPerDay(db, "nobody"),
  4: async () => {
    await db.exec(`
      DELETE FROM messages;
      INSERT INTO messages (chat_id, content, sent_at) VALUES
        ('c1', 'c', '2027-01-02 10:00:00'),
        ('c1', 'a', '2026-12-31 10:00:00'),
        ('c1', 'b', '2027-01-01 00:00:00'),
        ('c1', 'd', '2027-01-02 11:00:00');
    `);
    return messagesPerDay(db, "c1");
  },
});
