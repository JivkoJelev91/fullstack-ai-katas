import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp, findMine, type Conversation } from "../../src/backend/task9/task9";
import { expectError } from "../support/http";

const conversations: Conversation[] = [
  { id: "c1", userId: "u1", title: "Trip" },
  { id: "c3", userId: "u2", title: "Bob's notes" },
];

describe("BACKEND-009", () => {
  it("returns the user's own conversation", () => {
    expect(findMine(conversations, "c1", "u1")).toEqual({ id: "c1", userId: "u1", title: "Trip" });
  });

  it("returns undefined for another user's conversation", () => {
    expect(findMine(conversations, "c3", "u1")).toBeUndefined();
  });

  it("returns undefined for an unknown id", () => {
    expect(findMine(conversations, "xyz", "u1")).toBeUndefined();
  });

  it("protects the endpoint: u1 gets 404 for u2's conversation", async () => {
    expectError(await request(createApp(conversations)).get("/conversations/c3").set("x-user-id", "u1"), 404, "c3 belongs to u2.");
  });

  it.each([
    ["c3", "u2", "Bob's notes"],
    ["c1", "u2", undefined],
    ["c1", "nobody", undefined],
    ["", "u1", undefined],
  ])("id %s, user %s → %s", (id, userId, title) => {
    expect(findMine(conversations, id, userId)?.title).toBe(title);
  });

  it("the endpoint returns the user's own conversation", async () => {
    const res = await request(createApp(conversations)).get("/conversations/c1").set("x-user-id", "u1");
    expect(res.body).toEqual(conversations[0]);
  });
});
