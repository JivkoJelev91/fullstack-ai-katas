import type { Express } from "express";
import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp, type Note } from "../../src/express/task16/task16";
import { expectError, expectStatus } from "../support/http";

const time = "2026-03-01T10:00:00.000Z";
const notes = (): Note[] => [
  { id: "n1", ownerId: "u-alice", title: "Alice private", body: "", visibility: "private", createdAt: time, updatedAt: time },
  { id: "n2", ownerId: "u-alice", title: "Alice team", body: "", visibility: "team", createdAt: time, updatedAt: time },
];

let app: Express;
beforeEach(() => {
  app = createApp(notes());
});
const remove = (token: string, id: string) => request(app).delete(`/notes/${id}`).set("Authorization", `Bearer ${token}`);

describe("EXPRESS-016", () => {
  it("deletes the owner's note", async () => {
    const res = await remove("token-alice", "n1");
    expectStatus(res, 204, "Alice owns n1, so it must be deleted.");
    expect(res.text ?? "", "A 204 response has an empty body").toBe("");
  });

  it("returns 404 the second time, because the note is gone", async () => {
    await remove("token-alice", "n1");
    expectError(await remove("token-alice", "n1"), 404, "n1 was already deleted.");
  });

  it("returns 403 for a team note of someone else", async () => {
    expectError(await remove("token-bob", "n2"), 403, "n2 is Alice's, so Bob may not delete it.");
  });

  it.each(["n1", "n2"])("an admin can delete %s", async (id) => {
    expectStatus(await remove("token-root", id), 204, "An admin may delete everything.");
  });

  it("returns 404 for a private note of someone else", async () => {
    expectError(await remove("token-bob", "n1"), 404, "Bob can't see n1.");
  });

  it("returns 404 for an unknown note", async () => {
    expectError(await remove("token-alice", "xyz"), 404, "There is no note xyz.");
  });

  it("removes only this note", async () => {
    await remove("token-alice", "n1");
    expectStatus(await remove("token-alice", "n2"), 204, "n2 must still be there.");
  });

  it("keeps the note after a 403", async () => {
    await remove("token-bob", "n2");
    expectStatus(await remove("token-alice", "n2"), 204, "Bob's request must not delete n2.");
  });
});
