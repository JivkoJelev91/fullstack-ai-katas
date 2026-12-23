import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/task15/task15";
import { expectStatus } from "../support/http";

// Tests 1-6 are the examples in task15.md, with the same data. Every test checks only the response: status and body.
// npm run test:backend:15 1 runs only test 1.

describe("BACKEND-015", () => {
  it("1. Example 1: queue = [\"Old doc.\"], text \"Cats purr.\" → 202 { position: 2 }", async () => {
    const res = await request(createApp(["Old doc."])).post("/documents").send({ type: "text", content: "Cats purr." });
    expectStatus(res, 202, "Wrong status.");
    expect(res.body).toEqual({ position: 2 });
  });

  it("2. Example 2: queue = [\"Old doc.\",\"Dogs bark.\"], text \"Birds sing.\" → 202 { position: 3 }", async () => {
    const res = await request(createApp(["Old doc.", "Dogs bark."])).post("/documents").send({ type: "text", content: "Birds sing." });
    expectStatus(res, 202, "Wrong status.");
    expect(res.body).toEqual({ position: 3 });
  });

  it("3. Example 3: queue = [\"Old doc.\"], video \"Cats purr.\" → 415 {}", async () => {
    const res = await request(createApp(["Old doc."])).post("/documents").send({ type: "video", content: "Cats purr." });
    expectStatus(res, 415, "Wrong status.");
    expect(res.body).toEqual({});
  });

  it("4. Example 4: queue = [\"Old doc.\"], text \"Twenty-one characters\" → 413 {}", async () => {
    const res = await request(createApp(["Old doc."])).post("/documents").send({ type: "text", content: "Twenty-one characters" });
    expectStatus(res, 413, "Wrong status.");
    expect(res.body).toEqual({});
  });

  it("5. Example 5: queue = [\"Old doc.\"], text \"Exactly twenty chars\" → 202 { position: 2 }", async () => {
    const res = await request(createApp(["Old doc."])).post("/documents").send({ type: "text", content: "Exactly twenty chars" });
    expectStatus(res, 202, "Wrong status.");
    expect(res.body).toEqual({ position: 2 });
  });

  it("6. Example 6: queue = [\"Old doc.\"], video \"Twenty-one characters\" → 415 {}", async () => {
    const res = await request(createApp(["Old doc."])).post("/documents").send({ type: "video", content: "Twenty-one characters" });
    expectStatus(res, 415, "Wrong status.");
    expect(res.body).toEqual({});
  });
});
