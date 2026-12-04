import { describe, expect, it } from "vitest";
import { messagesAfter } from "../../src/backend/task5/task5";
import { createChatDb, insertConversation, insertMessages } from "../support/chat-db";

describe("BACKEND-005", () => {
  it.each([
    [0, [{ seq: 1, content: "one" }, { seq: 2, content: "two" }]],
    [2, [{ seq: 3, content: "three" }]],
  ])("messages after %d", async (after, expected) => {
    const db = await createChatDb();
    await insertConversation(db, "c1", "u1");
    await insertConversation(db, "c2", "u1");
    await insertMessages(db, "c1", ["one", "two", "three"]);
    await insertMessages(db, "c2", ["other"]);
    expect(await messagesAfter(db, "c1", after, 2)).toEqual(expected);
  }, 20_000);

  it.each([
    ["c1", 0, 10, [1, 2, 3]],
    ["c1", 1, 1, [2]],
    ["c1", 2, 5, [3]],
    ["c1", 3, 5, []],
    ["c2", 0, 5, [4]],
  ] as Array<[string, number, number, number[]]>)("%s after %d, at most %d", async (conversation, after, limit, expected) => {
    const db = await createChatDb();
    await insertConversation(db, "c1", "u1");
    await insertConversation(db, "c2", "u1");
    await insertMessages(db, "c1", ["one", "two", "three"]);
    await insertMessages(db, "c2", ["other"]);
    expect((await messagesAfter(db, conversation, after, limit)).map((message) => message.seq)).toEqual(expected);
  }, 20_000);
});
