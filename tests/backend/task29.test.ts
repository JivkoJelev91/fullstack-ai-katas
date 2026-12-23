import { PGlite } from "@electric-sql/pglite";
import { describe, expect, it } from "vitest";
import { lastMessages } from "../../src/backend/task29/task29";

// Tests 1-4 are the examples in task29.md, with the same data. Every test checks only what lastMessages returns.
// npm run test:backend:29 1 runs only test 1; npm run try:backend:29 1 runs the same call without the tests.

async function dbWith(rows: Array<[string, string, string]>) {
  const db = await PGlite.create();
  await db.exec("CREATE TABLE messages (id SERIAL PRIMARY KEY, chat_id TEXT NOT NULL, content TEXT NOT NULL, sent_at TIMESTAMP NOT NULL)");
  for (const [chatId, content, sentAt] of rows) {
    await db.query("INSERT INTO messages (chat_id, content, sent_at) VALUES ($1, $2, $3)", [chatId, content, sentAt]);
  }
  return db;
}

describe("BACKEND-029", () => {
  it("1. Example 1: work, home, trip", async () => {
    const db = await dbWith([
      ["work", "Meeting at 10?", "2026-12-01 09:00:00"],
      ["home", "Buy bread", "2026-12-01 12:00:00"],
      ["work", "Yes, see you", "2026-12-01 09:05:00"],
      ["trip", "Tickets are booked", "2026-11-20 18:00:00"],
      ["home", "And milk", "2026-12-01 12:00:00"],
    ]);
    expect(await lastMessages(db)).toEqual([
      { chatId: "home", content: "And milk" },
      { chatId: "work", content: "Yes, see you" },
      { chatId: "trip", content: "Tickets are booked" },
    ]);
  }, 20_000);

  it("2. Example 2: no messages → []", async () => {
    expect(await lastMessages(await dbWith([]))).toEqual([]);
  }, 20_000);

  it("3. Example 3: three messages of a with the same time", async () => {
    const db = await dbWith([
      ["a", "first", "2026-06-01 10:00:00"],
      ["a", "second", "2026-06-01 10:00:00"],
      ["a", "third", "2026-06-01 10:00:00"],
    ]);
    expect(await lastMessages(db)).toEqual([{ chatId: "a", content: "third" }]);
  }, 20_000);

  it("4. Example 4: zoo, apple, mango; apple's older message saved last", async () => {
    const db = await dbWith([
      ["zoo", "z", "2026-01-03 00:00:00"],
      ["apple", "a2", "2026-01-04 00:00:00"],
      ["mango", "m", "2026-01-02 00:00:00"],
      ["apple", "a", "2026-01-01 00:00:00"],
    ]);
    expect(await lastMessages(db)).toEqual([
      { chatId: "apple", content: "a2" },
      { chatId: "zoo", content: "z" },
      { chatId: "mango", content: "m" },
    ]);
  }, 20_000);
});
