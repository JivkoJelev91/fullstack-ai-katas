import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/task34/task34";
import { chatDbOfTest } from "../support/prisma-chat-db";
import { send } from "../support/send";

// Tests 1-7 are the examples in task34.md, with the same data. Every test checks only the response.
// npm run test:backend:34 1 runs only test 1; npm run try:backend:34 1 sends the same request without the tests.
const trip = [
  { title: "Bank", userId: "u2", messages: ["Hi", "Hello!"] },
  { title: "Trip", userId: "u1", messages: ["Where to?", "Rome", "When?", "In May", "How long?", "A week", "Nice"] },
];
const lunch = [
  { title: "Lunch", userId: "u1", messages: ["Pizza?", "Yes", "At one"] },
  { title: "Work", userId: "u1", messages: ["Ready?", "Almost"] },
];

describe("BACKEND-034", () => {
  it("1. Example 1: the first page of 7 messages → 3, 4, 5 and next 5", async () => {
    const app = createApp(await chatDbOfTest(trip));
    const response = await send(app, ["GET", "/conversations/2/messages", { user: "u1" }]);
    expect(response).toEqual({
      status: 200,
      body: {
        messages: [
          { id: 3, text: "Where to?" },
          { id: 4, text: "Rome" },
          { id: 5, text: "When?" },
        ],
        next: 5,
      },
    });
  }, 20_000);

  it("2. Example 2: after=5 → 6, 7, 8 and next 8", async () => {
    const app = createApp(await chatDbOfTest(trip));
    const response = await send(app, ["GET", "/conversations/2/messages?after=5", { user: "u1" }]);
    expect(response).toEqual({
      status: 200,
      body: {
        messages: [
          { id: 6, text: "In May" },
          { id: 7, text: "How long?" },
          { id: 8, text: "A week" },
        ],
        next: 8,
      },
    });
  }, 20_000);

  it("3. Example 3: after=8 → 9 and next null", async () => {
    const app = createApp(await chatDbOfTest(trip));
    const response = await send(app, ["GET", "/conversations/2/messages?after=8", { user: "u1" }]);
    expect(response).toEqual({
      status: 200,
      body: {
        messages: [
          { id: 9, text: "Nice" },
        ],
        next: null,
      },
    });
  }, 20_000);

  it("4. Example 4: exactly 3 messages → all of them and next null", async () => {
    const app = createApp(await chatDbOfTest(lunch));
    const response = await send(app, ["GET", "/conversations/1/messages", { user: "u1" }]);
    expect(response).toEqual({
      status: 200,
      body: {
        messages: [
          { id: 1, text: "Pizza?" },
          { id: 2, text: "Yes" },
          { id: 3, text: "At one" },
        ],
        next: null,
      },
    });
  }, 20_000);

  it("5. Example 5: after is abc → 400", async () => {
    const app = createApp(await chatDbOfTest(lunch));
    const response = await send(app, ["GET", "/conversations/1/messages?after=abc", { user: "u1" }]);
    expect(response).toEqual({ status: 400, body: { error: expect.any(String) } });
  }, 20_000);

  it("6. Example 6: after is 1.5 → 400", async () => {
    const app = createApp(await chatDbOfTest(lunch));
    const response = await send(app, ["GET", "/conversations/1/messages?after=1.5", { user: "u1" }]);
    expect(response).toEqual({ status: 400, body: { error: expect.any(String) } });
  }, 20_000);

  it("7. Example 7: after is -1 → 400", async () => {
    const app = createApp(await chatDbOfTest(lunch));
    const response = await send(app, ["GET", "/conversations/1/messages?after=-1", { user: "u1" }]);
    expect(response).toEqual({ status: 400, body: { error: expect.any(String) } });
  }, 20_000);
});
