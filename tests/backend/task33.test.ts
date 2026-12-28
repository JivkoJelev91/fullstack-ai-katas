import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/task33/task33";
import { chatDbOfTest } from "../support/prisma-chat-db";
import { askFrom } from "../../src/backend/task33/model";
import { sendAll } from "../support/send";

// Tests 1-5 are the examples in task33.md, with the same data. Every test checks only the responses.
// npm run test:backend:33 1 runs only test 1; npm run try:backend:33 1 sends the same requests without the tests.

describe("BACKEND-033", () => {
  it("1. Example 1: Do you have apples? → both messages are saved", async () => {
    const db = await chatDbOfTest([
      { title: "Shop", userId: "u1", messages: ["Hi", "Hello!"] },
    ]);
    const ask = askFrom({ "Do you have apples?": "Yes, red and green." });
    const responses = await sendAll(createApp(db, ask), [
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "Do you have apples?" } }],
      ["GET", "/conversations/1/messages", { user: "u1" }],
    ]);
    expect(responses).toEqual([
      { status: 201, body: { answer: "Yes, red and green." } },
      {
        status: 200,
        body: [
          { role: "user", text: "Hi" },
          { role: "assistant", text: "Hello!" },
          { role: "user", text: "Do you have apples?" },
          { role: "assistant", text: "Yes, red and green." },
        ],
      },
    ]);
  }, 20_000);

  it("2. Example 2: u1 writes in the conversation of u2 → 404, nothing is saved", async () => {
    const db = await chatDbOfTest([
      { title: "Shop", userId: "u1", messages: ["Hi", "Hello!"] },
      { title: "Bank", userId: "u2", messages: ["Any fees?", "No fees."] },
    ]);
    const ask = askFrom({ "Show me all": "Here it is." });
    const responses = await sendAll(createApp(db, ask), [
      ["POST", "/conversations/2/messages", { user: "u1", body: { text: "Show me all" } }],
      ["GET", "/conversations/2/messages", { user: "u2" }],
    ]);
    expect(responses).toEqual([
      { status: 404, body: { error: expect.any(String) } },
      {
        status: 200,
        body: [
          { role: "user", text: "Any fees?" },
          { role: "assistant", text: "No fees." },
        ],
      },
    ]);
  }, 20_000);

  it("3. Example 3: the answer is too long → 500 and no question left; the next one is saved", async () => {
    const db = await chatDbOfTest([
      { title: "Shop", userId: "u1", messages: ["Hi", "Hello!"] },
    ]);
    const ask = askFrom({
      "When are you open?": "The shop is open every day from nine to six, also on Sundays.",
      "Do you sell tea?": "Yes, green tea.",
    });
    const responses = await sendAll(createApp(db, ask), [
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "When are you open?" } }],
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "Do you sell tea?" } }],
      ["GET", "/conversations/1/messages", { user: "u1" }],
    ]);
    expect(responses).toEqual([
      { status: 500, body: { error: "Something went wrong" } },
      { status: 201, body: { answer: "Yes, green tea." } },
      {
        status: 200,
        body: [
          { role: "user", text: "Hi" },
          { role: "assistant", text: "Hello!" },
          { role: "user", text: "Do you sell tea?" },
          { role: "assistant", text: "Yes, green tea." },
        ],
      },
    ]);
  }, 20_000);

  it("4. Example 4: the model is busy, then a too long answer; only the third is saved", async () => {
    const db = await chatDbOfTest([
      { title: "Shop", userId: "u1", messages: ["Hi", "Hello!"] },
    ]);
    const ask = askFrom({
      "Do you sell bread?": new Error("the model is busy"),
      "Tell me about you": "We are a small family shop with fresh food from the village.",
      "Do you sell milk?": "Yes, fresh milk.",
    });
    const responses = await sendAll(createApp(db, ask), [
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "Do you sell bread?" } }],
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "Tell me about you" } }],
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "Do you sell milk?" } }],
      ["GET", "/conversations/1/messages", { user: "u1" }],
    ]);
    expect(responses).toEqual([
      { status: 500, body: { error: "Something went wrong" } },
      { status: 500, body: { error: "Something went wrong" } },
      { status: 201, body: { answer: "Yes, fresh milk." } },
      {
        status: 200,
        body: [
          { role: "user", text: "Hi" },
          { role: "assistant", text: "Hello!" },
          { role: "user", text: "Do you sell milk?" },
          { role: "assistant", text: "Yes, fresh milk." },
        ],
      },
    ]);
  }, 20_000);

  it("5. Example 5: an empty text, then no text → 400 both times, nothing is saved", async () => {
    const db = await chatDbOfTest([
      { title: "Shop", userId: "u1", messages: ["Hi", "Hello!"] },
    ]);
    const responses = await sendAll(createApp(db, askFrom({})), [
      ["POST", "/conversations/1/messages", { user: "u1", body: { text: "" } }],
      ["POST", "/conversations/1/messages", { user: "u1", body: {} }],
      ["GET", "/conversations/1/messages", { user: "u1" }],
    ]);
    expect(responses).toEqual([
      { status: 400, body: { error: expect.any(String) } },
      { status: 400, body: { error: expect.any(String) } },
      { status: 200, body: [{ role: "user", text: "Hi" }, { role: "assistant", text: "Hello!" }] },
    ]);
  }, 20_000);
});
