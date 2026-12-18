import { PGlite } from "@electric-sql/pglite";
import { describe, expect, it } from "vitest";
import { lastMessages } from "../../src/backend/task29/task29";

async function dbWith(rows: Array<[string, string, string]>) {
  const db = await PGlite.create();
  await db.exec("CREATE TABLE messages (id SERIAL PRIMARY KEY, chat_id TEXT NOT NULL, content TEXT NOT NULL, sent_at TIMESTAMP NOT NULL)");
  for (const [chatId, content, sentAt] of rows) {
    await db.query("INSERT INTO messages (chat_id, content, sent_at) VALUES ($1, $2, $3)", [chatId, content, sentAt]);
  }
  return db;
}

describe("BACKEND-029", () => {
  it("returns the newest message of every chat, the newest chat first", async () => {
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

  it("returns [] without messages", async () => {
    expect(await lastMessages(await dbWith([]))).toEqual([]);
  }, 20_000);

  it("uses the time, not the order the messages were added", async () => {
    const db = await dbWith([
      ["a", "new", "2026-06-02 10:00:00"],
      ["a", "old", "2026-06-01 10:00:00"],
    ]);
    expect(await lastMessages(db)).toEqual([{ chatId: "a", content: "new" }]);
  }, 20_000);

  it("takes the bigger id when the time is the same", async () => {
    const db = await dbWith([
      ["a", "first", "2026-06-01 10:00:00"],
      ["a", "second", "2026-06-01 10:00:00"],
      ["a", "third", "2026-06-01 10:00:00"],
    ]);
    expect(await lastMessages(db)).toEqual([{ chatId: "a", content: "third" }]);
  }, 20_000);

  it("sorts the chats by the time of their last message, not by name", async () => {
    const db = await dbWith([
      ["zoo", "z", "2026-01-03 00:00:00"],
      ["apple", "a", "2026-01-01 00:00:00"],
      ["mango", "m", "2026-01-02 00:00:00"],
      ["apple", "a2", "2026-01-04 00:00:00"],
    ]);
    expect((await lastMessages(db)).map((row) => row.chatId)).toEqual(["apple", "zoo", "mango"]);
  }, 20_000);

  it("returns only chatId and content", async () => {
    const [row] = await lastMessages(await dbWith([["a", "hi", "2026-01-01 00:00:00"]]));
    expect(Object.keys(row!).sort()).toEqual(["chatId", "content"]);
  }, 20_000);
});
