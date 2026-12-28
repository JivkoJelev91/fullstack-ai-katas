import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/task35/task35";
import { chatDbOfTest } from "../support/prisma-chat-db";
import { sendAll } from "../support/send";

// Tests 1-4 are the examples in task35.md, with the same data. Every test checks only the responses.
// npm run test:backend:35 1 runs only test 1; npm run try:backend:35 1 sends the same requests without the tests.

describe("BACKEND-035", () => {
  it("1. Example 1: u1 deletes Recipes → only Travel is left", async () => {
    const db = await chatDbOfTest([
      { title: "Recipes", userId: "u1", messages: 3 },
      { title: "Travel", userId: "u1", messages: 2 },
    ]);
    const responses = await sendAll(createApp(db), [
      ["DELETE", "/conversations/1", { user: "u1" }],
      ["GET", "/conversations", { user: "u1" }],
    ]);
    expect(responses).toEqual([
      { status: 204, body: {} },
      { status: 200, body: [{ id: 2, title: "Travel" }] },
    ]);
  }, 20_000);

  it("2. Example 2: u1 deletes the conversation of u2 → 404, it is still there", async () => {
    const db = await chatDbOfTest([
      { title: "Music", userId: "u1", messages: 1 },
      { title: "Bank", userId: "u2", messages: 4 },
    ]);
    const responses = await sendAll(createApp(db), [
      ["DELETE", "/conversations/2", { user: "u1" }],
      ["GET", "/conversations", { user: "u2" }],
    ]);
    expect(responses).toEqual([
      { status: 404, body: { error: expect.any(String) } },
      { status: 200, body: [{ id: 2, title: "Bank" }] },
    ]);
  }, 20_000);

  it("3. Example 3: the same conversation two times → 204, then 404", async () => {
    const db = await chatDbOfTest([
      { title: "Garden", userId: "u1", messages: 2 },
      { title: "Books", userId: "u1", messages: 1 },
    ]);
    const responses = await sendAll(createApp(db), [
      ["DELETE", "/conversations/2", { user: "u1" }],
      ["DELETE", "/conversations/2", { user: "u1" }],
      ["GET", "/conversations", { user: "u1" }],
    ]);
    expect(responses).toEqual([
      { status: 204, body: {} },
      { status: 404, body: { error: expect.any(String) } },
      { status: 200, body: [{ id: 1, title: "Garden" }] },
    ]);
  }, 20_000);

  it("4. Example 4: the id is abc and 1.5 → 400, nothing is deleted", async () => {
    const db = await chatDbOfTest([
      { title: "Chess", userId: "u1", messages: 1 },
    ]);
    const responses = await sendAll(createApp(db), [
      ["DELETE", "/conversations/abc", { user: "u1" }],
      ["DELETE", "/conversations/1.5", { user: "u1" }],
      ["GET", "/conversations", { user: "u1" }],
    ]);
    expect(responses).toEqual([
      { status: 400, body: { error: expect.any(String) } },
      { status: 400, body: { error: expect.any(String) } },
      { status: 200, body: [{ id: 1, title: "Chess" }] },
    ]);
  }, 20_000);
});
