import { describe, expect, it } from "vitest";
import { listConversations } from "../../src/backend/task4/task4";
import { createChatDb, insertConversation, insertMessages } from "../support/chat-db";

// Tests 1-3 are the examples in task4.md, with the same data. Every test checks only what listConversations returns.
// npm run test:backend:4 1 runs only test 1; npm run try:backend:4 1 runs the same call without the tests.

describe("BACKEND-004", () => {
  it("1. Example 1: Trip (2 messages), Empty (0), Bob of u2; userId = u1", async () => {
    const db = await createChatDb();
    await insertConversation(db, "c1", "u1", "Trip");
    await insertConversation(db, "c2", "u1", "Empty");
    await insertConversation(db, "c3", "u2", "Bob");
    await insertMessages(db, "c1", ["Hi", "Hello"]);
    expect(await listConversations(db, "u1")).toEqual([
      { title: "Empty", messages: 0 },
      { title: "Trip", messages: 2 },
    ]);
  }, 20_000);

  it("2. Example 2: Work (1), Art (2), Music (0); userId = u1", async () => {
    const db = await createChatDb();
    await insertConversation(db, "c1", "u1", "Work");
    await insertConversation(db, "c2", "u1", "Art");
    await insertConversation(db, "c3", "u1", "Music");
    await insertMessages(db, "c1", ["Hi"]);
    await insertMessages(db, "c2", ["Hi", "Hello"]);
    expect(await listConversations(db, "u1")).toEqual([
      { title: "Art", messages: 2 },
      { title: "Music", messages: 0 },
      { title: "Work", messages: 1 },
    ]);
  }, 20_000);

  it("3. Example 3: Trip of u1; userId = u2 → []", async () => {
    const db = await createChatDb();
    await insertConversation(db, "c1", "u1", "Trip");
    await insertMessages(db, "c1", ["Hi"]);
    expect(await listConversations(db, "u2")).toEqual([]);
  }, 20_000);
});
