import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/task36/task36";
import { chatDbOfTest } from "../support/prisma-chat-db";
import { sendAll } from "../support/send";

// Tests 1-4 are the examples in task36.md, with the same data. Every test checks only the responses.
// npm run test:backend:36 1 runs only test 1; npm run try:backend:36 1 sends the same request without the tests.

describe("BACKEND-036", () => {
  it("1. Example 1: u1 asks for the list", async () => {
    const db = await chatDbOfTest([
      { title: "Guitar", userId: "u1", messages: 3 },
      { title: "Cooking", userId: "u2", messages: 2 },
      { title: "Chess", userId: "u1", messages: 1 },
    ]);
    const responses = await sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u1" }],
    ]);
    expect(responses).toEqual([
      { status: 200, body: [
        { id: 3, title: "Chess", messages: 1 },
        { id: 1, title: "Guitar", messages: 3 },
      ] },
    ]);
  }, 20_000);

  it("2. Example 2: a conversation with no messages", async () => {
    const db = await chatDbOfTest([
      { title: "Travel", userId: "u1", messages: 2 },
      { title: "Books", userId: "u1", messages: 0 },
      { title: "Music", userId: "u2", messages: 4 },
    ]);
    const responses = await sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u1" }],
    ]);
    expect(responses).toEqual([
      { status: 200, body: [
        { id: 2, title: "Books", messages: 0 },
        { id: 1, title: "Travel", messages: 2 },
      ] },
    ]);
  }, 20_000);

  it("3. Example 3: there is no user u9 → 404", async () => {
    const db = await chatDbOfTest([
      { title: "Running", userId: "u1", messages: 2 },
      { title: "Yoga", userId: "u2", messages: 5 },
    ], [], ["u1", "u2"]);
    const responses = await sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u9" }],
    ]);
    expect(responses).toEqual([
      { status: 404, body: { error: expect.any(String) } },
    ]);
  }, 20_000);

  it("4. Example 4: u3 exists, but has no conversations → 200 []", async () => {
    const db = await chatDbOfTest([
      { title: "Painting", userId: "u1", messages: 3 },
    ], [], ["u1", "u3"]);
    const responses = await sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u3" }],
    ]);
    expect(responses).toEqual([
      { status: 200, body: [] },
    ]);
  }, 20_000);
});
