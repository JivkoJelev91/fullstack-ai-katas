import { describe, expect, it } from "vitest";
import { listConversations } from "../../src/backend/task30/task30";
import { createPrismaChatDb } from "../support/prisma-chat-db";

// Tests 1-3 are the examples in task30.md, with the same data. Every test checks only what listConversations returns.
// npm run test:backend:30 1 runs only test 1; npm run try:backend:30 1 runs the same call without the tests.

describe("BACKEND-030", () => {
  it("1. Example 1: Recipes (3 messages), Homework (1), Party of u2; userId = u1", async () => {
    const db = await createPrismaChatDb([
      { title: "Recipes", userId: "u1", messages: 3 },
      { title: "Homework", userId: "u1", messages: 1 },
      { title: "Party", userId: "u2", messages: 2 },
    ]);
    expect(await listConversations(db, "u1")).toEqual([
      { title: "Homework", messages: 1 },
      { title: "Recipes", messages: 3 },
    ]);
  }, 20_000);

  it("2. Example 2: Travel (2), Books (0), Music (4); userId = u1", async () => {
    const db = await createPrismaChatDb([
      { title: "Travel", userId: "u1", messages: 2 },
      { title: "Books", userId: "u1", messages: 0 },
      { title: "Music", userId: "u1", messages: 4 },
    ]);
    expect(await listConversations(db, "u1")).toEqual([
      { title: "Books", messages: 0 },
      { title: "Music", messages: 4 },
      { title: "Travel", messages: 2 },
    ]);
  }, 20_000);

  it("3. Example 3: Garden of u1; userId = u3 → []", async () => {
    const db = await createPrismaChatDb([{ title: "Garden", userId: "u1", messages: 1 }]);
    expect(await listConversations(db, "u3")).toEqual([]);
  }, 20_000);
});
