// Runs your function with the example from task28.md, without the tests: you see your console.log, OUTPUT and EXPECTED.
// Run it: npm run try:backend:28   (change the data below to try other cases)
import { PGlite } from "@electric-sql/pglite";
import { tryIt } from "../../ai-basics/try-helpers";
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

await tryIt(() => messagesPerDay(db, "c1"), [{ day: "2026-12-01", count: 2 }, { day: "2026-12-03", count: 3 }]);
