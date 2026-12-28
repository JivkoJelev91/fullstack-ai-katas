import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/task31/task31";
import { chatDbOfTest } from "../support/prisma-chat-db";
import { sendAll } from "../support/send";

// Tests 1-4 are the examples in task31.md, with the same data. Every test checks only the responses.
// npm run test:backend:31 1 runs only test 1; npm run try:backend:31 1 sends the same request without the tests.

describe("BACKEND-031", () => {
  it("1. Example 1: the list of u1, the newest first", async () => {
    const db = await chatDbOfTest([
      { title: "Recipes", userId: "u1" },
      { title: "Party", userId: "u2" },
      { title: "Homework", userId: "u1" },
    ], [], ["u1", "u2"]);
    const responses = await sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u1" }],
    ]);
    expect(responses).toEqual([
      { status: 200, body: [{ id: 3, title: "Homework" }, { id: 1, title: "Recipes" }] },
    ]);
  }, 20_000);

  it("2. Example 2: u3 exists, but has no conversations → 200 []", async () => {
    const db = await chatDbOfTest([
      { title: "Garden", userId: "u1" },
    ], [], ["u1", "u3"]);
    const responses = await sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u3" }],
    ]);
    expect(responses).toEqual([
      { status: 200, body: [] },
    ]);
  }, 20_000);

  it("3. Example 3: there is no user u9 → 404", async () => {
    const db = await chatDbOfTest([
      { title: "Travel", userId: "u1" },
      { title: "Books", userId: "u2" },
    ], [], ["u1", "u2"]);
    const responses = await sendAll(createApp(db), [
      ["GET", "/conversations", { user: "u9" }],
    ]);
    expect(responses).toEqual([
      { status: 404, body: { error: expect.any(String) } },
    ]);
  }, 20_000);

  it("4. Example 4: wrong address and wrong method → 404 as JSON", async () => {
    const db = await chatDbOfTest([
      { title: "Music", userId: "u1" },
    ], [], ["u1"]);
    const responses = await sendAll(createApp(db), [
      ["GET", "/conversation", { user: "u1" }],
      ["POST", "/conversations", { user: "u1" }],
    ]);
    expect(responses).toEqual([
      { status: 404, body: { error: expect.any(String) } },
      { status: 404, body: { error: expect.any(String) } },
    ]);
  }, 20_000);
});
