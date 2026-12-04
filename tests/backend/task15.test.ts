import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../../src/backend/task15/task15";
import { expectStatus } from "../support/http";

describe("BACKEND-015", () => {
  it.each([
    [{ type: "text", content: "Cats purr." }, 202, ["Cats purr."]],
    [{ type: "video", content: "Cats purr." }, 415, []],
    [{ type: "text", content: "A text with more than 20 characters" }, 413, []],
  ])("%j → %d", async (body, status, expected) => {
    const queue: string[] = [];
    const res = await request(createApp(queue)).post("/documents").send(body);
    expectStatus(res, status, "Wrong status.");
    expect(queue, "the queue after the request").toEqual(expected);
  });

  it.each([
    ["exactly 20 characters", "text", "x".repeat(20), 202],
    ["21 characters", "text", "x".repeat(21), 413],
    ["an image", "image", "Cats", 415],
    ["a video that is also too long", "video", "x".repeat(21), 415],
  ])("%s", async (_name, type, content, status) => {
    expectStatus(await request(createApp([])).post("/documents").send({ type, content }), status, "Wrong status.");
  });

  it("keeps the order of the documents", async () => {
    const queue: string[] = [];
    const app = createApp(queue);
    for (const content of ["one", "two", "three"]) await request(app).post("/documents").send({ type: "text", content });
    expect(queue).toEqual(["one", "two", "three"]);
  });
});
