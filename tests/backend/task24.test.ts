import { describe, expect, it } from "vitest";
import { createAiBackend, MODEL, SYSTEM_PROMPT } from "../../src/backend/task24/task24";
import { modelTable, play, verifier } from "../support/play-requests";

// Tests 1-5 are the examples in task24.md, with the same data. Every test makes a new app, sends its requests one by one
// and checks only the responses. npm run test:backend:24 1 runs only test 1.

const system = { role: "system" as const, content: SYSTEM_PROMPT };
const user = (content: string) => ({ role: "user" as const, content });
const assistant = (content: string) => ({ role: "assistant" as const, content });
/** A request of the task: the right model and maxTokens, with these messages. */
const sent = (...messages: Array<ReturnType<typeof user> | ReturnType<typeof assistant>>) => ({ model: MODEL, maxTokens: 500, messages: [system, ...messages] });

describe("BACKEND-024", () => {
  it("1. Example 1: a whole conversation", async () => {
    const app = createAiBackend({ verifier, llm: modelTable([
      [sent(user("Where to go?")), "Try Lisbon."],
      [sent(user("Where to go?"), assistant("Try Lisbon."), user("When?")), "In spring."],
    ]) });
    const responses = await play(app, [
      ["ana", "POST", "/conversations", { title: "Trip" }],
      ["ana", "POST", "/conversations/<id1>/messages", { content: "Where to go?" }],
      ["ana", "POST", "/conversations/<id1>/messages", { content: "When?" }],
      ["ana", "GET", "/conversations/<id1>/messages"],
      ["ana", "GET", "/conversations"],
    ]);
    expect(responses).toEqual([
      { status: 201, body: { id: "<id1>", title: "Trip", createdAt: "<time>" } },
      { status: 201, body: { reply: "Try Lisbon." } },
      { status: 201, body: { reply: "In spring." } },
      { status: 200, body: { data: [{ role: "user", content: "Where to go?" }, { role: "assistant", content: "Try Lisbon." }, { role: "user", content: "When?" }, { role: "assistant", content: "In spring." }] } },
      { status: 200, body: { data: [{ id: "<id1>", title: "Trip", messageCount: 4 }] } },
    ]);
  });

  it("2. Example 2: health, tokens, unknown route, unexpected error", async () => {
    const app = createAiBackend({ verifier, llm: modelTable([]) });
    const responses = await play(app, [
      ["no token", "GET", "/health"],
      ["no token", "GET", "/conversations"],
      ["wrong token", "POST", "/conversations", { title: "Trip" }],
      ["ana", "GET", "/no-such-route"],
      ["broken token", "GET", "/conversations"],
      ["ana", "GET", "/conversations"],
    ]);
    expect(responses).toEqual([
      { status: 200, body: { status: "ok" } },
      { status: 401, body: { error: "<any message>" } },
      { status: 401, body: { error: "<any message>" } },
      { status: 404, body: { error: "<any message>" } },
      { status: 500, body: { error: "Internal server error" } },
      { status: 200, body: { data: [] } },
    ]);
  });

  it("3. Example 3: every user sees only their own", async () => {
    const app = createAiBackend({ verifier, llm: modelTable([[sent(user("Hi")), "Hello Bob."]]) });
    const responses = await play(app, [
      ["ana", "POST", "/conversations", { title: "Trip" }],
      ["ana", "POST", "/conversations", { title: "Work" }],
      ["bob", "GET", "/conversations"],
      ["bob", "GET", "/conversations/<id1>/messages"],
      ["bob", "POST", "/conversations/<id1>/messages", { content: "Hi" }],
      ["ana", "GET", "/conversations/no-such-id/messages"],
      ["ana", "GET", "/conversations"],
    ]);
    expect(responses).toEqual([
      { status: 201, body: { id: "<id1>", title: "Trip", createdAt: "<time>" } },
      { status: 201, body: { id: "<id2>", title: "Work", createdAt: "<time>" } },
      { status: 200, body: { data: [] } },
      { status: 404, body: { error: "<any message>" } },
      { status: 404, body: { error: "<any message>" } },
      { status: 404, body: { error: "<any message>" } },
      { status: 200, body: { data: [{ id: "<id1>", title: "Trip", messageCount: 0 }, { id: "<id2>", title: "Work", messageCount: 0 }] } },
    ]);
  });

  it("4. Example 4: wrong title or content", async () => {
    const app = createAiBackend({ verifier, llm: modelTable([[{}, "Hello."]]) });
    const responses = await play(app, [
      ["ana", "POST", "/conversations", { title: "" }],
      ["ana", "POST", "/conversations", { title: "x".repeat(101) }],
      ["ana", "POST", "/conversations", { name: "Trip" }],
      ["ana", "POST", "/conversations", { title: "x".repeat(100) }],
      ["ana", "POST", "/conversations/<id1>/messages", { content: "" }],
      ["ana", "POST", "/conversations/<id1>/messages", { content: "x".repeat(4001) }],
      ["ana", "POST", "/conversations/<id1>/messages", { content: 5 }],
      ["ana", "GET", "/conversations/<id1>/messages"],
    ]);
    expect(responses).toEqual([
      { status: 400, body: { error: "<any message>" } },
      { status: 400, body: { error: "<any message>" } },
      { status: 400, body: { error: "<any message>" } },
      { status: 201, body: { id: "<id1>", title: "x".repeat(100), createdAt: "<time>" } },
      { status: 400, body: { error: "<any message>" } },
      { status: 400, body: { error: "<any message>" } },
      { status: 400, body: { error: "<any message>" } },
      { status: 200, body: { data: [] } },
    ]);
  });

  it("5. Example 5: the model fails", async () => {
    const app = createAiBackend({ verifier, llm: modelTable([
      [sent(user("Hi")), new Error("provider down")],
      [sent(user("Hello?")), "Hello."],
    ]) });
    const responses = await play(app, [
      ["ana", "POST", "/conversations", { title: "Trip" }],
      ["ana", "POST", "/conversations/<id1>/messages", { content: "Hi" }],
      ["ana", "GET", "/conversations/<id1>/messages"],
      ["ana", "POST", "/conversations/<id1>/messages", { content: "Hello?" }],
      ["ana", "GET", "/conversations/<id1>/messages"],
    ]);
    expect(responses).toEqual([
      { status: 201, body: { id: "<id1>", title: "Trip", createdAt: "<time>" } },
      { status: 502, body: { error: "<any message>" } },
      { status: 200, body: { data: [] } },
      { status: 201, body: { reply: "Hello." } },
      { status: 200, body: { data: [{ role: "user", content: "Hello?" }, { role: "assistant", content: "Hello." }] } },
    ]);
  });
});
