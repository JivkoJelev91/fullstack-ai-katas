import type { Express } from "express";
import request from "supertest";
import type { CompletionRequest, LLMClient } from "../../src/ai/shared/llm";
import { reply, whenGets } from "./mock-llm";

export type Sent = [who: "ana" | "bob" | "no token" | "wrong token" | "broken token", method: "GET" | "POST" | "DELETE", path: string, body?: object];

const TOKENS = { ana: "ana-token", bob: "bob-token", "wrong token": "wrong-token", "broken token": "broken-token" };

/** The users of the examples. The token "broken-token" makes verify throw. */
export const verifier = {
  verify: async (token: string) => {
    if (token === "broken-token") throw new Error("the login service is down");
    return token === "ana-token" ? { id: "u1", email: "ana@example.com" } : token === "bob-token" ? { id: "u2", email: "bob@example.com" } : null;
  },
};

/**
 * Sends the requests one after another to one app. Returns every response, in order.
 * In a path "<id1>" is the id of the first created thing. In the responses the ids are written "<id1>", "<id2>",
 * createdAt "<time>", and the text of an error (not of a 500) "<any message>", because the task lets you choose them.
 */
export async function play(app: Express, requests: Sent[]): Promise<Array<{ status: number; body?: unknown }>> {
  const ids: string[] = [];
  const results: Array<{ status: number; body?: unknown }> = [];
  for (const [who, method, path, body] of requests) {
    const url = path.replace(/<id(\d+)>/g, (_, n: string) => ids[Number(n) - 1] ?? "no-such-id");
    let sending = method === "GET" ? request(app).get(url) : method === "POST" ? request(app).post(url) : request(app).delete(url);
    if (who !== "no token") sending = sending.set("Authorization", `Bearer ${TOKENS[who]}`);
    const res = await (body ? sending.send(body) : sending);
    if (method === "POST" && res.status === 201 && typeof res.body?.id === "string") ids.push(res.body.id);
    results.push({ status: res.status, ...(res.text ? { body: tidy(res.body, ids, res.status) } : {}) });
  }
  return results;
}

function tidy(value: unknown, ids: string[], status: number): unknown {
  return JSON.parse(JSON.stringify(value), (key, item: unknown) => {
    if (typeof item !== "string") return item;
    if ((key === "id" || key === "documentId") && ids.includes(item)) return `<id${ids.indexOf(item) + 1}>`;
    if (key === "createdAt") return "<time>";
    if (key === "error" && status !== 500) return "<any message>";
    return item;
  });
}

/** Answers every request from a table. For a request that is not in the table it answers "the model got: <the request>". */
export function modelTable(rows: Array<[expected: Partial<CompletionRequest>, answer: string | Error]>): LLMClient {
  return {
    async complete(sent) {
      let last = reply("the model has no answer in this example");
      for (const [expected, answer] of rows) {
        const text = answer instanceof Error ? "FAIL" : answer;
        last = await whenGets(expected, text)(sent);
        if (last.text !== text) continue;
        if (answer instanceof Error) throw answer;
        return last;
      }
      return last;
    },
  };
}

/** Gives every text its vector from the table. Throws for a text that is not in the table, or when it gets no texts. */
export function vectorTable(table: Record<string, number[]>) {
  return {
    dimensions: Object.values(table)[0]!.length,
    embed: async (texts: string[]) =>
      texts.map((text) => {
        const vector = table[text];
        if (!vector) throw new Error(`the embedder has no vector for ${JSON.stringify(text)}`);
        return [...vector];
      }),
  };
}
