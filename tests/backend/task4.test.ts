import { describe, expect, it } from "vitest";
import { listConversations } from "../../src/backend/task4/task4";
import { createChatDb, insertConversation, insertMessages } from "../support/chat-db";

describe("BACKEND-004", () => {
  it("returns the user's conversations with the number of messages", async () => {
    const db = await createChatDb();
    await insertConversation(db, "c1", "u1", "Trip");
    await insertConversation(db, "c2", "u1", "Empty");
    await insertConversation(db, "c3", "u2", "Bob");
    await insertMessages(db, "c1", ["Hi", "Hello"]);
    expect(await listConversations(db, "u1")).toEqual([
      { title: "Empty", messages: 0 },
      { title: "Trip", messages: 2 },
    ]);
  }, 20_000);

  it.each([
    ["no conversations", {}, []],
    ["one conversation", { Trip: 1 }, [["Trip", 1]]],
    ["a conversation without messages", { Trip: 0 }, [["Trip", 0]]],
    ["sorted by title", { Work: 1, Art: 2, Music: 0 }, [["Art", 2], ["Music", 0], ["Work", 1]]],
  ] as Array<[string, Record<string, number>, Array<[string, number]>]>)("%s", async (_name, conversations, expected) => {
    const db = await createChatDb();
    for (const [title, count] of Object.entries(conversations)) {
      await insertConversation(db, title, "u1", title);
      await insertMessages(db, title, Array(count).fill("Hi"));
    }
    expect(await listConversations(db, "u1")).toEqual(expected.map(([title, messages]) => ({ title, messages })));
  }, 20_000);

  it("shows the second user only their own", async () => {
    const db = await createChatDb();
    await insertConversation(db, "c1", "u1", "Trip");
    await insertConversation(db, "c2", "u2", "Bob");
    expect(await listConversations(db, "u2")).toEqual([{ title: "Bob", messages: 0 }]);
  }, 20_000);
});
