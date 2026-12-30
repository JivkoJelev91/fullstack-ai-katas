import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/task35/task35";
import { chatDbOfTest } from "../support/prisma-chat-db";
import { send } from "../support/send";

// Tests 1-3 are the examples in task35.md, with the same data. Every test checks only the response.
// npm run test:backend:35 1 runs only test 1; npm run try:backend:35 1 sends the same request without the tests.

describe("BACKEND-035", () => {
  it("1. Example 1: u1 deletes Recipes → 200, its 3 messages are deleted too", async () => {
    const db = await chatDbOfTest([
      { title: "Recipes", userId: "u1", messages: 3 },
      { title: "Travel", userId: "u1", messages: 2 },
    ]);
    const response = await send(createApp(db), ["DELETE", "/conversations/1", { user: "u1" }]);
    expect(response).toEqual({ status: 200, body: { left: { conversations: 1, messages: 2 } } });
  }, 20_000);

  it("2. Example 2: u2 deletes the conversation of u1 → 404, nothing is deleted", async () => {
    const db = await chatDbOfTest([
      { title: "Recipes", userId: "u1", messages: 3 },
      { title: "Travel", userId: "u1", messages: 2 },
    ]);
    const response = await send(createApp(db), ["DELETE", "/conversations/2", { user: "u2" }]);
    expect(response).toEqual({ status: 404, body: { error: expect.any(String), left: { conversations: 2, messages: 5 } } });
  }, 20_000);

  it("3. Example 3: there is no conversation 9 → 404, nothing is deleted", async () => {
    const db = await chatDbOfTest([
      { title: "Recipes", userId: "u1", messages: 3 },
      { title: "Travel", userId: "u1", messages: 2 },
    ]);
    const response = await send(createApp(db), ["DELETE", "/conversations/9", { user: "u1" }]);
    expect(response).toEqual({ status: 404, body: { error: expect.any(String), left: { conversations: 2, messages: 5 } } });
  }, 20_000);
});
