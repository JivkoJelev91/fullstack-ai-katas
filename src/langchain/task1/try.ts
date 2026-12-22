// Runs your chain once, with the example from task1.md, and prints the answer.
// Run it: F5 in task1.ts, or npm run try:langchain:1   (change the data below to try other cases)
import { SimpleChatModel } from "@langchain/core/language_models/chat_models";
import type { BaseMessage } from "@langchain/core/messages";
import { fakeLLM, tryIt } from "../../ai-basics/try-helpers";
import { makeChain } from "./task1";

const llm = fakeLLM("Bonjour");

/** Our model in the shape LangChain wants. */
class TryModel extends SimpleChatModel {
  _llmType() {
    return "try";
  }
  async _call(messages: BaseMessage[]) {
    const roles = { system: "system", ai: "assistant" } as Record<string, "system" | "assistant">;
    const answer = await llm.complete({ model: "try", maxTokens: 200, messages: messages.map((m) => ({ role: roles[m.getType()] ?? "user", content: m.text })) });
    return answer.text;
  }
}

await tryIt(async () => console.log(await makeChain(new TryModel({})).invoke({ language: "French", text: "Hello" })));
