// HELPERS of task1: ready, don't change them. The fake model of the examples, in the shape LangChain wants.
import { SimpleChatModel } from "@langchain/core/language_models/chat_models";
import type { BaseMessage } from "@langchain/core/messages";
import type { LLMClient } from "../../ai/shared/llm";
import { fakeLLMWhen } from "../../ai-basics/try-helpers";

class ExampleModel extends SimpleChatModel {
  constructor(private readonly llm: LLMClient) {
    super({});
  }

  _llmType() {
    return "example";
  }

  async _call(messages: BaseMessage[]) {
    const role = (message: BaseMessage) => (message.getType() === "system" ? "system" : "user");
    const { text } = await this.llm.complete({ model: "example", maxTokens: 200, messages: messages.map((m) => ({ role: role(m), content: m.text })) });
    return text;
  }
}

/** Answers `answer` only when it gets the right two messages. Otherwise it answers "the model got: <the messages>". */
export function modelFor(language: string, text: string, answer: string) {
  const messages = [
    { role: "system", content: `Translate to ${language}.` },
    { role: "user", content: text },
  ];
  return new ExampleModel(fakeLLMWhen(messages, answer));
}
