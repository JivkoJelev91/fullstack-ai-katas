import { describe, expect, it } from "vitest";
import { createAiBackend, MODEL, SYSTEM_PROMPT } from "../../src/backend/task25/task25";
import { modelTable, play, vectorTable, verifier } from "../support/play-requests";

// Tests 1-6 are the examples in task25.md, with the same data. Every test makes a new app, sends its requests one by one
// and checks only the responses. npm run test:backend:25 1 runs only test 1.

const embedder = vectorTable({
  "Cats purr when happy.": [0.8, 0.6, 0],
  "Cats sleep 16 hours a day.": [1, 0.1, 0],
  "Dogs need daily walks.": [0, 1, 0],
  "Soup is good for cats and dogs.": [0.5, 0.5, 0.7],
  "How long do cats sleep?": [1, 0, 0],
  "What do dogs need?": [0, 1, 0],
});
/** A request of the task: the right model, maxTokens and system prompt, with this user message. */
const sent = (content: string) => ({ model: MODEL, maxTokens: 500, messages: [{ role: "system" as const, content: SYSTEM_PROMPT }, { role: "user" as const, content }] });

describe("BACKEND-025", () => {
  it("1. Example 1: upload, ask, delete, ask again", async () => {
    const app = createAiBackend({ verifier, embedder, llm: modelTable([[sent("Sources:\n[1] Cats sleep 16 hours a day.\n[2] Cats purr when happy.\n\nQuestion: How long do cats sleep?"), "About 16 hours [1]."]]) });
    const responses = await play(app, [
      ["ana", "POST", "/documents", { title: "Cats", content: "Cats purr when happy.\n\nCats sleep 16 hours a day." }],
      ["ana", "POST", "/ask", { question: "How long do cats sleep?" }],
      ["ana", "DELETE", "/documents/<id1>"],
      ["ana", "GET", "/documents"],
      ["ana", "POST", "/ask", { question: "How long do cats sleep?" }],
    ]);
    expect(responses).toEqual([
      { status: 201, body: { id: "<id1>", title: "Cats", chunkCount: 2 } },
      { status: 200, body: { answer: "About 16 hours [1].", citations: [{ source: 1, documentId: "<id1>" }] } },
      { status: 204 },
      { status: 200, body: { data: [] } },
      { status: 200, body: { answer: "I could not find this in your documents.", citations: [] } },
    ]);
  });

  it("2. Example 2: the best 3 chunks of two documents, many citations", async () => {
    const app = createAiBackend({ verifier, embedder, llm: modelTable([[sent("Sources:\n[1] Cats sleep 16 hours a day.\n[2] Cats purr when happy.\n[3] Soup is good for cats and dogs.\n\nQuestion: How long do cats sleep?"), "They purr [2], sleep [1] and purr again [2]. They eat soup [3]. They fly [7]."]]) });
    const responses = await play(app, [
      ["ana", "POST", "/documents", { title: "Dogs", content: "\n\n  Dogs need daily walks.  \n\n\n\nSoup is good for cats and dogs." }],
      ["ana", "POST", "/documents", { title: "Cats", content: "Cats purr when happy.\n\nCats sleep 16 hours a day." }],
      ["ana", "GET", "/documents"],
      ["ana", "POST", "/ask", { question: "How long do cats sleep?" }],
    ]);
    expect(responses).toEqual([
      { status: 201, body: { id: "<id1>", title: "Dogs", chunkCount: 2 } },
      { status: 201, body: { id: "<id2>", title: "Cats", chunkCount: 2 } },
      { status: 200, body: { data: [{ id: "<id1>", title: "Dogs", chunkCount: 2 }, { id: "<id2>", title: "Cats", chunkCount: 2 }] } },
      { status: 200, body: { answer: "They purr [2], sleep [1] and purr again [2]. They eat soup [3]. They fly [7].", citations: [{ source: 2, documentId: "<id2>" }, { source: 1, documentId: "<id2>" }, { source: 3, documentId: "<id1>" }] } },
    ]);
  });

  it("3. Example 3: every user has only their own documents", async () => {
    const app = createAiBackend({ verifier, embedder, llm: modelTable([[sent("Sources:\n[1] Dogs need daily walks.\n[2] Soup is good for cats and dogs.\n\nQuestion: What do dogs need?"), "Daily walks [1]."]]) });
    const responses = await play(app, [
      ["ana", "POST", "/documents", { title: "Cats", content: "Cats purr when happy.\n\nCats sleep 16 hours a day." }],
      ["bob", "GET", "/documents"],
      ["bob", "POST", "/ask", { question: "How long do cats sleep?" }],
      ["bob", "DELETE", "/documents/<id1>"],
      ["bob", "POST", "/documents", { title: "Dogs", content: "\n\n  Dogs need daily walks.  \n\n\n\nSoup is good for cats and dogs." }],
      ["bob", "POST", "/ask", { question: "What do dogs need?" }],
      ["ana", "GET", "/documents"],
    ]);
    expect(responses).toEqual([
      { status: 201, body: { id: "<id1>", title: "Cats", chunkCount: 2 } },
      { status: 200, body: { data: [] } },
      { status: 200, body: { answer: "I could not find this in your documents.", citations: [] } },
      { status: 404, body: { error: "<any message>" } },
      { status: 201, body: { id: "<id2>", title: "Dogs", chunkCount: 2 } },
      { status: 200, body: { answer: "Daily walks [1].", citations: [{ source: 1, documentId: "<id2>" }] } },
      { status: 200, body: { data: [{ id: "<id1>", title: "Cats", chunkCount: 2 }] } },
    ]);
  });

  it("4. Example 4: health, tokens, unknown route", async () => {
    const app = createAiBackend({ verifier, embedder, llm: modelTable([]) });
    const responses = await play(app, [
      ["no token", "GET", "/health"],
      ["no token", "GET", "/documents"],
      ["wrong token", "POST", "/ask", { question: "How long do cats sleep?" }],
      ["ana", "GET", "/no-such-route"],
    ]);
    expect(responses).toEqual([
      { status: 200, body: { status: "ok" } },
      { status: 401, body: { error: "<any message>" } },
      { status: 401, body: { error: "<any message>" } },
      { status: 404, body: { error: "<any message>" } },
    ]);
  });

  it("5. Example 5: wrong title, content or question", async () => {
    const app = createAiBackend({ verifier, embedder, llm: modelTable([]) });
    const responses = await play(app, [
      ["ana", "POST", "/documents", { title: "", content: "Dogs need daily walks." }],
      ["ana", "POST", "/documents", { title: "x".repeat(201), content: "Dogs need daily walks." }],
      ["ana", "POST", "/documents", { title: "Empty", content: "  \n\n  " }],
      ["ana", "POST", "/documents", { title: "Nothing" }],
      ["ana", "POST", "/ask", { question: "" }],
      ["ana", "DELETE", "/documents/no-such-id"],
      ["ana", "GET", "/documents"],
    ]);
    expect(responses).toEqual([
      { status: 400, body: { error: "<any message>" } },
      { status: 400, body: { error: "<any message>" } },
      { status: 400, body: { error: "<any message>" } },
      { status: 400, body: { error: "<any message>" } },
      { status: 400, body: { error: "<any message>" } },
      { status: 404, body: { error: "<any message>" } },
      { status: 200, body: { data: [] } },
    ]);
  });

  it("6. Example 6: the embedder and the model fail", async () => {
    const app = createAiBackend({ verifier, embedder, llm: modelTable([[{}, new Error("provider down")]]) });
    const responses = await play(app, [
      ["ana", "POST", "/documents", { title: "Birds", content: "Birds can sing." }],
      ["ana", "GET", "/documents"],
      ["ana", "POST", "/documents", { title: "Cats", content: "Cats purr when happy.\n\nCats sleep 16 hours a day." }],
      ["ana", "POST", "/ask", { question: "Do cats fly?" }],
      ["ana", "POST", "/ask", { question: "How long do cats sleep?" }],
    ]);
    expect(responses).toEqual([
      { status: 502, body: { error: "<any message>" } },
      { status: 200, body: { data: [] } },
      { status: 201, body: { id: "<id1>", title: "Cats", chunkCount: 2 } },
      { status: 502, body: { error: "<any message>" } },
      { status: 502, body: { error: "<any message>" } },
    ]);
  });
});
