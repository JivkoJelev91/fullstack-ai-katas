/**
 * A real model on your own computer, through Ollama (https://ollama.com). No API key.
 * Used only by `npm run try:... real`. The tests always use fake models.
 */
import { LLMProviderError, type LLMClient } from "./llm";

const URL = "http://127.0.0.1:11434";
/** Another model: set OLLAMA_MODEL, for example qwen3.5:2b. */
export const OLLAMA_MODEL = process.env.OLLAMA_MODEL ?? "qwen3.5:4b";

/** Why the local model can't be used, or null when it is ready. */
export async function ollamaProblem(): Promise<string | null> {
  try {
    const response = await fetch(`${URL}/api/tags`, { signal: AbortSignal.timeout(3000) });
    if (!response.ok) return `Ollama answered with status ${response.status}`;
    const { models } = (await response.json()) as { models: Array<{ name: string }> };
    return models.some((m) => m.name === OLLAMA_MODEL) ? null : `run "ollama pull ${OLLAMA_MODEL}" first`;
  } catch {
    return "Ollama is not running";
  }
}

/** Ignores request.model: the tasks ask for a Claude model, the answer comes from OLLAMA_MODEL. */
export const ollama: LLMClient = {
  async complete({ messages, maxTokens, temperature, signal }) {
    const response = await fetch(`${URL}/api/chat`, {
      method: "POST",
      signal,
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        messages,
        stream: false,
        think: false, // no long reasoning before the answer: it would use up maxTokens
        keep_alive: "1m", // free the memory one minute after the last call
        options: { num_predict: maxTokens, temperature },
      }),
    });
    if (!response.ok) throw new LLMProviderError(await response.text(), response.status);
    const body = (await response.json()) as {
      message: { content: string };
      done_reason: string;
      prompt_eval_count?: number;
      eval_count?: number;
    };
    return {
      text: body.message.content,
      usage: { inputTokens: body.prompt_eval_count ?? 0, outputTokens: body.eval_count ?? 0 },
      stopReason: body.done_reason === "length" ? "max_tokens" : "end",
    };
  },
};
