import express from "express";
import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { createApp, validateBody } from "../../src/backend/task1/task1";
import { expectStatus } from "../support/http";

describe("BACKEND-001", () => {
  describe("valid body", () => {
    it("calls the handler with the parsed body (defaults filled in)", async () => {
      const res = await request(createApp()).post("/conversations").send({ title: "Trip ideas" });
      expectStatus(res, 201, "A valid body must reach the handler, which returns 201.");
      expect(res.body, 'req.body must be the parsed data, so "model" gets its default "fast"').toEqual({ title: "Trip ideas", model: "fast" });
    });

    it("fills in the default and removes the extra field in one request", async () => {
      const res = await request(createApp()).post("/conversations").send({ title: "Trip ideas", extra: 1 });
      expectStatus(res, 201, "A valid body must reach the handler, which returns 201.");
      expect(res.body, '"model" gets its default and "extra" is removed').toEqual({ title: "Trip ideas", model: "fast" });
    });

    it("removes fields that are not in the schema", async () => {
      const res = await request(createApp()).post("/conversations").send({ title: "Trip ideas", model: "smart", extra: 1 });
      expectStatus(res, 201, "A valid body must reach the handler, which returns 201.");
      expect(res.body, 'req.body must be the parsed data, so "extra" is removed').toEqual({ title: "Trip ideas", model: "smart" });
    });
  });

  describe("invalid body", () => {
    it("returns 400 with the invalid field", async () => {
      const res = await request(createApp()).post("/conversations").send({});
      expectStatus(res, 400, "A body without a title must return 400.");
      expect(typeof res.body.error, "error must be a string").toBe("string");
      expect(res.body.fields, 'fields must be ["title"]').toEqual(["title"]);
    });

    it("lists every invalid field", async () => {
      const res = await request(createApp()).post("/conversations").send({ title: "", model: "huge" });
      expectStatus(res, 400, "An empty title and an unknown model must return 400.");
      expect([...(res.body.fields ?? [])].sort(), 'fields must contain "title" and "model"').toEqual(["model", "title"]);
    });

    it("does not call the route handler", async () => {
      const handler = vi.fn((_req: express.Request, res: express.Response) => res.json({ ok: true }));
      const app = express();
      app.use(express.json());
      app.post("/items", validateBody(z.object({ name: z.string() })), handler);

      const res = await request(app).post("/items").send({ name: 42 });
      expectStatus(res, 400, "An invalid body must return 400.");
      expect(res.body.fields, 'fields must be ["name"]: validate with the schema passed to validateBody').toEqual(["name"]);
      expect(handler, "The handler must not run when the body is invalid (do not call next())").not.toHaveBeenCalled();
    });
  });

  describe("any schema", () => {
    it("lets a valid body through with the schema passed to it, and nothing fails after next()", async () => {
      const errors: unknown[] = [];
      const app = express();
      app.use(express.json());
      app.post("/items", validateBody(z.object({ name: z.string() })), (req, res) => {
        res.status(201).json(req.body);
      });
      app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
        errors.push(error);
        if (!res.headersSent) res.status(500).json({ error: String(error) });
      });

      const res = await request(app).post("/items").send({ name: "Pen" });
      expectStatus(res, 201, "A body valid for the schema passed to validateBody must reach the handler.");
      expect(res.body, "req.body must be the parsed data").toEqual({ name: "Pen" });
      expect(errors.map(String), "validateBody must not throw after next()").toEqual([]);
    });
  });
});
