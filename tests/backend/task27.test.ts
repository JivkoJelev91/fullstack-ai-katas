import { describe, expect, it } from "vitest";
import { silentUsers } from "../../src/backend/task27/task27";
import { createChatDb, insertConversation } from "../support/chat-db";

describe("BACKEND-027", () => {
  it("returns the users without a conversation", async () => {
    const db = await createChatDb();
    await insertConversation(db, "c1", "u1");
    expect(await silentUsers(db)).toEqual(["u2"]);
  }, 20_000);

  it.each([
    ["nobody wrote", [], ["u1", "u2"]],
    ["only u2 wrote", ["u2"], ["u1"]],
    ["both wrote", ["u1", "u2"], []],
    ["u1 wrote three times", ["u1", "u1", "u1"], ["u2"]],
    ["there is a third user", ["u1"], ["u0", "u2"]],
  ] as Array<[string, string[], string[]]>)("%s", async (name, writers, expected) => {
    const db = await createChatDb();
    if (name.includes("third")) await db.query("INSERT INTO users (id, email) VALUES ('u0', 'eve@example.com')");
    for (const [i, user] of writers.entries()) await insertConversation(db, "c" + i, user);
    expect(await silentUsers(db)).toEqual(expected);
  }, 20_000);
});
