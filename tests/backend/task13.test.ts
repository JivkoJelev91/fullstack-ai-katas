import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/task13/task13";

async function* pieces() {
  yield "Hel";
  yield "lo";
}

describe("BACKEND-013", () => {
  it("sends one event for every piece", async () => {
    const res = await request(createApp(pieces())).post("/chat").buffer(true);
    expect(res.text).toBe('data: {"text":"Hel"}\n\ndata: {"text":"lo"}\n\n');
  });

  it("has the content type text/event-stream", async () => {
    const res = await request(createApp(pieces())).post("/chat").buffer(true);
    expect(res.headers["content-type"]).toContain("text/event-stream");
  });

  async function* of(...texts: string[]) {
    for (const text of texts) yield text;
  }

  it.each([
    ["one piece", ["Hello"]],
    ["many pieces", ["a", "b", "c", "d", "e"]],
    ["spaces", ["Hello ", " you"]],
    ["quotes", ['He said "no"']],
    ["a new line inside a piece", ["one\ntwo"]],
    ["no pieces", []],
  ] as Array<[string, string[]]>)("sends %s", async (_name, texts) => {
    const res = await request(createApp(of(...texts))).post("/chat").buffer(true);
    expect(res.status).toBe(200);
    expect(res.text.split("\n\n").filter(Boolean).map((event) => JSON.parse(event.replace("data: ", "")))).toEqual(texts.map((text) => ({ text })));
  });
});
