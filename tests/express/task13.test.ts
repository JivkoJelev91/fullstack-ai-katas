import type { Express } from "express";
import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../../src/express/task13/task13";
import { expectError, expectStatus } from "../support/http";

const n2 = { id: "n2", ownerId: "u-alice", title: "Alice team", body: "shared", visibility: "team" as const, createdAt: "2026-03-01T10:01:00.000Z", updatedAt: "2026-03-01T10:01:00.000Z" };

let app: Express;
beforeEach(() => {
  app = createApp([{ ...n2 }]);
});
const patch = (id: string, body: object) => request(app).patch(`/notes/${id}`).set("Authorization", "Bearer token-alice").send(body);

describe("EXPRESS-013", () => {
  it("changes only the sent field", async () => {
    const res = await patch("n2", { title: "Renamed" });
    expectStatus(res, 200, "PATCH /notes/n2 must return 200.");
    expect(res.body, "Only title and updatedAt may be different").toEqual({ ...n2, title: "Renamed", updatedAt: res.body.updatedAt });
  });

  it("saves the change for the next request", async () => {
    await patch("n2", { title: "Renamed" });
    const res = await patch("n2", { body: "new body" });
    expect(res.body, "The title from the first request must still be there").toEqual({ ...n2, title: "Renamed", body: "new body", updatedAt: res.body.updatedAt });
  });

  it("sets updatedAt to the current time", async () => {
    const res = await patch("n2", { title: "Renamed" });
    expect(Date.parse(res.body.updatedAt), "updatedAt must be the current time").toBeGreaterThan(Date.parse(n2.updatedAt));
  });

  it("returns 404 for an unknown note", async () => {
    expectError(await patch("xyz", { title: "x" }), 404, "There is no note xyz.");
  });

  it("changes only the visibility", async () => {
    const res = await patch("n2", { visibility: "private" });
    expect(res.body).toEqual({ ...n2, visibility: "private", updatedAt: res.body.updatedAt });
  });

  it("changes all three fields at once", async () => {
    const changes = { title: "New", body: "Text", visibility: "private" };
    const res = await patch("n2", changes);
    expect(res.body).toEqual({ ...n2, ...changes, updatedAt: res.body.updatedAt });
  });

  it("can make the body empty", async () => {
    const res = await patch("n2", { body: "" });
    expect(res.body, 'body was sent as ""').toEqual({ ...n2, body: "", updatedAt: res.body.updatedAt });
  });

  it("changes nothing else when the body is {}", async () => {
    const res = await patch("n2", {});
    expectStatus(res, 200, "An empty change is fine.");
    expect(res.body).toEqual({ ...n2, updatedAt: res.body.updatedAt });
  });

  it("never changes id, ownerId and createdAt", async () => {
    const res = await patch("n2", { title: "New", id: "x", ownerId: "u-bob", createdAt: "2000-01-01T00:00:00.000Z" });
    expect(res.body).toEqual({ ...n2, title: "New", updatedAt: res.body.updatedAt });
  });

  it("keeps the last of two changes", async () => {
    await patch("n2", { title: "First" });
    const res = await patch("n2", { title: "Second" });
    expect(res.body.title).toBe("Second");
  });
});
