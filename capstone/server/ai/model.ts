// The model, chosen by .env. The rest of the app imports only `model` and doesn't know who answers.
import { createAnthropic } from "@ai-sdk/anthropic";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import type { LanguageModel } from "ai";
import "dotenv/config";
import { fakeModel } from "./fake";

const { ANTHROPIC_API_KEY, OLLAMA_MODEL } = process.env;
const CLAUDE = "claude-haiku-5-5"; // small and cheap, enough for this app

function choose(): { name: string; model: LanguageModel } {
  if (ANTHROPIC_API_KEY) return { name: CLAUDE, model: createAnthropic({ apiKey: ANTHROPIC_API_KEY })(CLAUDE) };
  if (OLLAMA_MODEL) {
    const ollama = createOpenAICompatible({ name: "ollama", baseURL: "http://127.0.0.1:11434/v1" });
    return { name: OLLAMA_MODEL, model: ollama(OLLAMA_MODEL) };
  }
  return { name: "fake", model: fakeModel };
}

export const { name: modelName, model } = choose();
