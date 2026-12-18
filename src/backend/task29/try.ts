// Runs your function with the example from task29.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:backend:29   (change the data below to try other cases)
import { PGlite } from "@electric-sql/pglite";
import { tryIt } from "../../ai-basics/try-helpers";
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

await tryIt(() => lastMessages(db), [
  { chatId: "home", content: "And milk" },
  { chatId: "work", content: "Yes, see you" },
  { chatId: "trip", content: "Tickets are booked" },
]);
