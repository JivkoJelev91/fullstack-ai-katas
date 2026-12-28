import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/task32/task32";
import { chatDbOfTest } from "../support/prisma-chat-db";
import { send } from "../support/send";

// Tests 1-4 are the examples in task32.md, with the same data. Every test checks only the responses.
// npm run test:backend:32 1 runs only test 1; npm run try:backend:32 1 sends the same request without the tests.
const ANY_ERROR = { error: expect.any(String) };

describe("BACKEND-032", () => {
  it("1. Example 1: ivan@example.com is free → 201", async () => {
    const app = createApp(await chatDbOfTest([], ["ana@example.com"]));
    const response = await send(app, ["POST", "/users", { body: { email: "ivan@example.com", password: "green-apple-7" } }]);
    expect(response).toEqual({ status: 201, body: { email: "ivan@example.com" } });
  }, 20_000);

  it("2. Example 2: ana@example.com is taken → 409", async () => {
    const app = createApp(await chatDbOfTest([], ["ana@example.com"]));
    const response = await send(app, ["POST", "/users", { body: { email: "ana@example.com", password: "blue-river-3" } }]);
    expect(response).toEqual({ status: 409, body: ANY_ERROR });
  }, 20_000);

  it("3. Example 3: maria@example.com two times at the same moment → one 201, one 409", async () => {
    const app = createApp(await chatDbOfTest([], ["ana@example.com"]));
    const responses = await Promise.all([
      send(app, ["POST", "/users", { body: { email: "maria@example.com", password: "old-train-5" } }]),
      send(app, ["POST", "/users", { body: { email: "maria@example.com", password: "red-window-9" } }]),
    ]);
    // Either of the two may be first, so they are ordered by status here.
    expect(responses.sort((a, b) => a.status - b.status)).toEqual([
      { status: 201, body: { email: "maria@example.com" } },
      { status: 409, body: ANY_ERROR },
    ]);
  }, 20_000);

  it("4. Example 4: no password, then an empty email → 400 both times", async () => {
    const app = createApp(await chatDbOfTest([], ["ana@example.com"]));
    const noPassword = await send(app, ["POST", "/users", { body: { email: "petar@example.com" } }]);
    const emptyEmail = await send(app, ["POST", "/users", { body: { email: "", password: "tall-tree-2" } }]);
    expect([noPassword, emptyEmail]).toEqual([
      { status: 400, body: ANY_ERROR },
      { status: 400, body: ANY_ERROR },
    ]);
  }, 20_000);
});
