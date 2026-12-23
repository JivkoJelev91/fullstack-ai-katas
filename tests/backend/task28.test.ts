import { PGlite } from "@electric-sql/pglite";
import { describe, expect, it } from "vitest";
import { messagesPerDay } from "../../src/backend/task28/task28";

// Tests 1-4 are the examples in task28.md, with the same data. Every test checks only what messagesPerDay returns.
// npm run test:backend:28 1 runs only test 1; npm run try:backend:28 1 runs the same call without the tests.

async function dbWith(rows: Array<[string, string, string]>) {
  const db = await PGlite.create();
  await db.exec("CREATE TABLE messages (id SERIAL PRIMARY KEY, chat_id TEXT NOT NULL, content TEXT NOT NULL, sent_at TIMESTAMP NOT NULL)");
  for (const [chatId, content, sentAt] of rows) {
    await db.query("INSERT INTO messages (chat_id, content, sent_at) VALUES ($1, $2, $3)", [chatId, content, sentAt]);
  }
  return db;
}

const example1: Array<[string, string, string]> = [
  ["c1", "Hi", "2026-12-01 09:15:00"],
  ["c1", "Are you there?", "2026-12-01 23:59:00"],
  ["c2", "Other chat", "2026-12-01 10:00:00"],
  ["c1", "Thanks!", "2026-12-03 08:00:00"],
  ["c1", "Bye", "2026-12-03 08:01:00"],
  ["c1", "One more", "2026-12-03 20:00:00"],
];

describe("BACKEND-028", () => {
  it("1. Example 1: the table of Example 1, chatId = c1", async () => {
    expect(await messagesPerDay(await dbWith(example1), "c1")).toEqual([
      { day: "2026-12-01", count: 2 },
      { day: "2026-12-03", count: 3 },
    ]);
  }, 20_000);

  it("2. Example 2: the table of Example 1, chatId = c2", async () => {
    expect(await messagesPerDay(await dbWith(example1), "c2")).toEqual([{ day: "2026-12-01", count: 1 }]);
  }, 20_000);

  it("3. Example 3: the table of Example 1, chatId = nobody → []", async () => {
    expect(await messagesPerDay(await dbWith(example1), "nobody")).toEqual([]);
  }, 20_000);

  it("4. Example 4: messages saved in another order, chatId = c1", async () => {
    const db = await dbWith([
      ["c1", "c", "2027-01-02 10:00:00"],
      ["c1", "a", "2026-12-31 10:00:00"],
      ["c1", "b", "2027-01-01 00:00:00"],
      ["c1", "d", "2027-01-02 11:00:00"],
    ]);
    expect(await messagesPerDay(db, "c1")).toEqual([
      { day: "2026-12-31", count: 1 },
      { day: "2027-01-01", count: 1 },
      { day: "2027-01-02", count: 2 },
    ]);
  }, 20_000);
});
