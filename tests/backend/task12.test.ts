import { describe, expect, it } from "vitest";
import type { ChatMessage } from "../../src/backend/shared";
import { buildChat } from "../../src/backend/task12/task12";

describe("BACKEND-012", () => {
  it("Example 1: 2 old messages + the new one", () => {
    const messages: ChatMessage[] = [
      { role: "user", content: "Where should I go?" },
      { role: "assistant", content: "Lisbon." },
    ];
    expect(buildChat(messages, "And in winter?")).toEqual([
      { role: "user", content: "Where should I go?" },
      { role: "assistant", content: "Lisbon." },
      { role: "user", content: "And in winter?" },
    ]);
  });

  it("Example 2: an empty chat gives only the new message", () => {
    expect(buildChat([], "Hi")).toEqual([{ role: "user", content: "Hi" }]);
  });

  it("Example 3: a chat that starts with the model's greeting", () => {
    expect(buildChat([{ role: "assistant", content: "Hello! How can I help?" }], "Book a table for two")).toEqual([
      { role: "assistant", content: "Hello! How can I help?" },
      { role: "user", content: "Book a table for two" },
    ]);
  });

  it("Example 4: a longer chat keeps all 4 old messages in order", () => {
    const messages: ChatMessage[] = [
      { role: "user", content: "One pizza, please" },
      { role: "assistant", content: "Which one?" },
      { role: "user", content: "Margherita" },
      { role: "assistant", content: "Anything else?" },
    ];
    expect(buildChat(messages, "A cola")).toEqual([
      { role: "user", content: "One pizza, please" },
      { role: "assistant", content: "Which one?" },
      { role: "user", content: "Margherita" },
      { role: "assistant", content: "Anything else?" },
      { role: "user", content: "A cola" },
    ]);
  });

  it("Example 5: content goes in as it is, with its spaces", () => {
    expect(buildChat([{ role: "assistant", content: "Is that all?" }], "  ok?  ")).toEqual([
      { role: "assistant", content: "Is that all?" },
      { role: "user", content: "  ok?  " },
    ]);
  });
});
