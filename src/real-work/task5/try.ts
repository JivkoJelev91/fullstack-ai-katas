// Repro of WORK-005: the main model is overloaded, the backup model works. Run it: npm run try:work:5
import { LLMProviderError, type LLMClient } from "../../ai/shared/llm";
import { completeReliably } from "../shop-assistant/llm-client";

const llm: LLMClient = {
  async complete(request) {
    console.log("call", request.model);
    if (request.model === "claude-haiku-5-5") throw new LLMProviderError("Overloaded", 529);
    return { text: "You have 30 days.", stopReason: "end", usage: { inputTokens: 100, outputTokens: 6 } };
  },
};

const waits: number[] = [];
try {
  const response = await completeReliably(
    llm,
    { model: "claude-haiku-5-5", maxTokens: 300, messages: [{ role: "user", content: "How many days do I have to return an item?" }] },
    { retries: 2, wait: async (ms) => void waits.push(ms), backupModel: "claude-sonnet-5-5" },
  );
  console.log("OUTPUT:  ", JSON.stringify(response.text), "waits", waits);
} catch (error) {
  console.log("THROWS:  ", String(error), "waits", waits);
}
console.log('EXPECTED: "You have 30 days." waits [ 500, 1000 ]');
