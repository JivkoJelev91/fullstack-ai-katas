import { describe, expect, it } from "vitest";
import { silentUsers } from "../../src/backend/task27/task27";
import { createChatDb, insertConversation } from "../support/chat-db";

// Tests 1-4 are the examples in task27.md, with the same data. Every test checks only what silentUsers returns.
// npm run test:backend:27 1 runs only test 1; npm run try:backend:27 1 runs the same call without the tests.
// createChatDb() makes the tables with the users u1 and u2.

describe("BACKEND-027", () => {
  it("1. Example 1: users u1, u2; c1 of u1 → [u2]", async () => {
    const db = await createChatDb();
    await insertConversation(db, "c1", "u1");
    expect(await silentUsers(db)).toEqual(["u2"]);
  }, 20_000);

  it("2. Example 2: users u1, u2; c1, c2, c3 of u2 → [u1]", async () => {
    const db = await createChatDb();
    await insertConversation(db, "c1", "u2");
    await insertConversation(db, "c2", "u2");
    await insertConversation(db, "c3", "u2");
    expect(await silentUsers(db)).toEqual(["u1"]);
  }, 20_000);

  it("3. Example 3: users u1, u2, u0; c1 of u1 → [u0, u2]", async () => {
    const db = await createChatDb();
    await db.query("INSERT INTO users (id, email) VALUES ('u0', 'eve@example.com')");
    await insertConversation(db, "c1", "u1");
    expect(await silentUsers(db)).toEqual(["u0", "u2"]);
  }, 20_000);

  it("4. Example 4: users u1, u2; c1 of u1, c2 of u2 → []", async () => {
    const db = await createChatDb();
    await insertConversation(db, "c1", "u1");
    await insertConversation(db, "c2", "u2");
    expect(await silentUsers(db)).toEqual([]);
  }, 20_000);
});
