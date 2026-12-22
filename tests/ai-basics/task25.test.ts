import { once } from "node:events";
import http from "node:http";
import type { AddressInfo } from "node:net";
import type { Express } from "express";
import { describe, expect, it } from "vitest";
import { createApp } from "../../src/ai-basics/task25/task25";

const log = (line: string) => (globalThis as { testLog?: string[] }).testLog?.push(line);

/** A fake model stream: a short pause before every piece; remembers how many pieces were read and when it was closed. */
function modelStream(pieces: string[]) {
  const state = { read: 0, closed: false };
  let markClosed!: () => void;
  const closed = new Promise<void>((resolve) => (markClosed = resolve));
  async function* stream() {
    try {
      for (const piece of pieces) {
        await new Promise((resolve) => setTimeout(resolve, 40));
        state.read++;
        yield piece;
      }
    } finally {
      state.closed = true;
      markClosed();
    }
  }
  // waits until the stream is closed, at most 1 second
  const waitClosed = () => Promise.race([closed, new Promise((resolve) => setTimeout(resolve, 1000))]);
  return { stream: stream(), state, waitClosed };
}

/** Sends a real POST /chat. With leaveAfter, the browser closes the connection after that many events. */
async function chat(app: Express, leaveAfter?: number): Promise<{ status: number; events: string[]; body: string }> {
  const server = app.listen(0);
  await once(server, "listening");
  const { port } = server.address() as AddressInfo;
  try {
    return await new Promise((resolve) => {
      let status = 0;
      const events: string[] = [];
      let body = "";
      const done = () => resolve({ status, events, body });
      const req = http.request({ port, method: "POST", path: "/chat" }, (res) => {
        status = res.statusCode ?? 0;
        let buffer = "";
        res.setEncoding("utf8");
        res.on("data", (chunk: string) => {
          buffer += chunk;
          body += chunk;
          for (let end = buffer.indexOf("\n\n"); end !== -1; end = buffer.indexOf("\n\n")) {
            const event = buffer.slice(0, end);
            buffer = buffer.slice(end + 2);
            try {
              events.push(JSON.parse(event.replace(/^data: /, "")).text);
            } catch {
              events.push(event);
            }
            if (events.length === leaveAfter) {
              req.destroy(); // the browser closes the connection
              done();
            }
          }
        });
        res.on("end", done);
        res.on("close", done);
      });
      req.on("error", done);
      req.end();
    });
  } finally {
    server.closeAllConnections();
    server.close();
  }
}

const list = (pieces: string[]) => pieces.map((piece) => JSON.stringify(piece)).join(", ");
const ordinal = (n: number) => (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`);

/** Runs one case: logs INPUT and OUTPUT like task25.md, returns what the browser got and what the model did. */
async function run(pieces: string[], leaveAfter?: number) {
  const { stream, state, waitClosed } = modelStream(pieces);
  log(`INPUT:  answer = ${list(pieces)}`);
  log(`        ${leaveAfter === undefined ? "the browser stays to the end" : `the browser closes the connection after the ${ordinal(leaveAfter)} event`}`);
  const result = await chat(createApp(stream), leaveAfter);
  if (leaveAfter !== undefined) await waitClosed();
  log(`OUTPUT: ${result.status}, body: ${JSON.stringify(result.body)}`);
  log(`(pieces read from the model: ${state.read}, stream closed: ${state.closed})`);
  return { ...result, state };
}

describe("BASIC-025", () => {
  it("Example 1: stops reading the model when the browser leaves after the 2nd event", async () => {
    const { events, state } = await run(["Hel", "lo", " wor", "ld"], 2);
    expect(events).toEqual(["Hel", "lo"]);
    expect(state.read, "pieces read from the model: \"ld\" must never be read").toBeLessThanOrEqual(3);
    expect(state.closed, "leave the loop with break, so the stream is closed").toBe(true);
  });

  it("Example 2: sends every piece when the browser stays", async () => {
    const { status, body } = await run(["Yes", ", ", "sure"]);
    expect(status).toBe(200);
    expect(body).toBe('data: {"text":"Yes"}\n\ndata: {"text":", "}\n\ndata: {"text":"sure"}\n\n');
  });

  it("Example 3: stops when the browser leaves after the 1st event", async () => {
    const { events, state } = await run(["Ok", "!", " Bye"], 1);
    expect(events).toEqual(["Ok"]);
    expect(state.read, "pieces read from the model: \" Bye\" must never be read").toBeLessThanOrEqual(2);
    expect(state.closed, "leave the loop with break, so the stream is closed").toBe(true);
  });

  it.each([3, 4])("the browser leaves after %d of 5 events", async (after) => {
    const pieces = ["a", "b", "c", "d", "e"];
    const { events, state } = await run(pieces, after);
    expect(events).toEqual(pieces.slice(0, after));
    expect(state.read, "pieces read from the model").toBeLessThanOrEqual(after + 1);
    expect(state.closed, "leave the loop with break, so the stream is closed").toBe(true);
  });
});
