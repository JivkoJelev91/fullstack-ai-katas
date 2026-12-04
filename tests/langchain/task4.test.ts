import { describe, expect, it } from "vitest";
import { buildGraph } from "../../src/langchain/task4/task4";

// Typed loosely, because the empty starter returns nothing yet.
const build = buildGraph as () => any;

describe("LC-004", () => {
  it("remembers every conversation on its own", async () => {
    const graph = build();
    const send = async (thread_id: string, text: string) => (await graph.invoke({ messages: [text] }, { configurable: { thread_id } })).messages;
    expect(await send("ann", "Hi")).toEqual(["Hi", "I have 1 messages"]);
    expect(await send("ann", "Bye")).toEqual(["Hi", "I have 1 messages", "Bye", "I have 3 messages"]);
    expect(await send("bob", "Hi")).toEqual(["Hi", "I have 1 messages"]);
  }, 20_000);

  it("counts two messages that are sent together", async () => {
    const { messages } = await build().invoke({ messages: ["Hi", "Are you there?"] }, { configurable: { thread_id: "x" } });
    expect(messages).toEqual(["Hi", "Are you there?", "I have 2 messages"]);
  });

  it("keeps counting in a long conversation", async () => {
    const graph = build();
    for (let i = 0; i < 4; i++) await graph.invoke({ messages: ["Hi"] }, { configurable: { thread_id: "x" } });
    const { messages } = await graph.invoke({ messages: ["Bye"] }, { configurable: { thread_id: "x" } });
    expect(messages).toHaveLength(10);
    expect(messages.at(-1)).toBe("I have 9 messages");
  });

  it("remembers the state of the conversation", async () => {
    const graph = build(), thread = { configurable: { thread_id: "x" } };
    await graph.invoke({ messages: ["Hi"] }, thread);
    expect((await graph.getState(thread)).values.messages).toEqual(["Hi", "I have 1 messages"]);
  });

  it("another graph doesn't know the conversation", async () => {
    const thread = { configurable: { thread_id: "x" } };
    await build().invoke({ messages: ["Hi"] }, thread);
    expect((await build().invoke({ messages: ["Hi"] }, thread)).messages).toEqual(["Hi", "I have 1 messages"]);
  });
});
