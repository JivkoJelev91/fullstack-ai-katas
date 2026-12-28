import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/task31/task31";
import { chatDbOfTest } from "../support/prisma-chat-db";
import { send } from "../support/send";

// Tests 1-3 are the examples in task31.md, with the same data. Every test checks only the response.
// npm run test:backend:31 1 runs only test 1; npm run try:backend:31 1 sends the same request without the tests.

describe("BACKEND-031", () => {
  it("1. Example 1: Recipes and Homework of u1, Party of u2; u1 asks", async () => {
    const db = await chatDbOfTest([
      { title: "Recipes", userId: "u1", messages: 3 },
      { title: "Party", userId: "u2", messages: 2 },
      { title: "Homework", userId: "u1", messages: 1 },
    ]);
    const response = await send(createApp(db), ["GET", "/conversations", { user: "u1" }]);
    expect(response).toEqual({ status: 200, body: [
      { id: 3, title: "Homework", messages: 1 },
      { id: 1, title: "Recipes", messages: 3 },
    ] });
  }, 20_000);

  it("2. Example 2: Books has no messages, Music is of u2; u1 asks", async () => {
    const db = await chatDbOfTest([
      { title: "Travel", userId: "u1", messages: 2 },
      { title: "Books", userId: "u1", messages: 0 },
      { title: "Music", userId: "u2", messages: 4 },
    ]);
    const response = await send(createApp(db), ["GET", "/conversations", { user: "u1" }]);
    expect(response).toEqual({ status: 200, body: [
      { id: 2, title: "Books", messages: 0 },
      { id: 1, title: "Travel", messages: 2 },
    ] });
  }, 20_000);

  it("3. Example 3: u3 has no conversations → []", async () => {
    const db = await chatDbOfTest([
      { title: "Garden", userId: "u1", messages: 1 },
    ]);
    const response = await send(createApp(db), ["GET", "/conversations", { user: "u3" }]);
    expect(response).toEqual({ status: 200, body: [] });
  }, 20_000);
});
