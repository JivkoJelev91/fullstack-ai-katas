import { beforeEach, describe, expect, it } from "vitest";
import type { PGlite } from "@electric-sql/pglite";
import { messagesAfter } from "../../src/backend/task5/task5";
import { createChatDb, insertConversation, insertMessages } from "../support/chat-db";

// Tests 1-4 are the examples in task5.md, with the same table. Every test checks only what messagesAfter returns.
// npm run test:backend:5 1 runs only test 1; npm run try:backend:5 1 runs the same call without the tests.

let db: PGlite;

beforeEach(async () => {
  db = await createChatDb();
  await insertConversation(db, "c1", "u1");
  await insertConversation(db, "c2", "u1");
  await insertMessages(db, "c1", ["one", "two", "three"]);
  await insertMessages(db, "c2", ["other"]);
}, 20_000);

describe("BACKEND-005", () => {
  it("1. Example 1: c1, after = 0, limit = 2", async () => {
    expect(await messagesAfter(db, "c1", 0, 2)).toEqual([{ seq: 1, content: "one" }, { seq: 2, content: "two" }]);
  });

  it("2. Example 2: c1, after = 2, limit = 2", async () => {
    expect(await messagesAfter(db, "c1", 2, 2)).toEqual([{ seq: 3, content: "three" }]);
  });

  it("3. Example 3: c2, after = 0, limit = 5", async () => {
    expect(await messagesAfter(db, "c2", 0, 5)).toEqual([{ seq: 4, content: "other" }]);
  });

  it("4. Example 4: c1, after = 3, limit = 5 → []", async () => {
    expect(await messagesAfter(db, "c1", 3, 5)).toEqual([]);
  });
});
