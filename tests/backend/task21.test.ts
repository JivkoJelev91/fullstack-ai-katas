import express from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";
import { requestLogger, type LogEntry } from "../../src/backend/task21/task21";

describe("BACKEND-021", () => {
  it.each([
    ["/hello", 200],
    ["/nothing", 404],
  ])("GET %s → status %d in the log", async (path, status) => {
    const logs: LogEntry[] = [];
    const app = express();
    app.use(requestLogger((entry) => logs.push(entry)));
    app.get("/hello", (_req, res) => void res.json({}));
    await request(app).get(path);
    await new Promise((resolve) => setImmediate(resolve));
    expect(logs).toEqual([{ method: "GET", path, status }]);
  });

  const run = async (...requests: Array<["get" | "post" | "delete", string]>) => {
    const logs: LogEntry[] = [];
    const app = express();
    app.use(requestLogger((entry) => logs.push(entry)));
    app.post("/notes", (_req, res) => void res.status(201).json({ saved: true }));
    app.delete("/notes", (_req, res) => void res.status(403).json({}));
    const bodies = [];
    for (const [method, path] of requests) bodies.push((await request(app)[method](path)).body);
    await new Promise((resolve) => setImmediate(resolve));
    return { logs, bodies };
  };

  it.each([
    ["post", "POST", "/notes", 201],
    ["delete", "DELETE", "/notes", 403],
    ["get", "GET", "/notes", 404],
  ] as const)("%s → %s %s, status %d", async (method, name, path, status) => {
    expect((await run([method, path])).logs).toEqual([{ method: name, path, status }]);
  });

  it("lets the request through", async () => {
    expect((await run(["post", "/notes"])).bodies).toEqual([{ saved: true }]);
  });

  it("writes one line for every request", async () => {
    expect((await run(["post", "/notes"], ["delete", "/notes"])).logs.map((entry) => entry.status)).toEqual([201, 403]);
  });
});
