import { LLMProviderError, type CompletionRequest, type CompletionResponse, type LLMClient } from "../../ai/shared/llm";

/** HTTP statuses of the provider that are worth a second try. */
export const RETRYABLE = [429, 500, 502, 503];

export interface ReliableOptions {
  /** How many times to try again after the first failure. */
  retries: number;
  /** Waits before a retry. The app waits for real; the tests pass a function that doesn't wait. */
  wait: (ms: number) => Promise<void>;
  /** The model to use when the main model still fails after all retries. Not used yet. */
  backupModel?: string;
}

export const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** One model call that survives short provider problems. */
export async function completeReliably(llm: LLMClient, request: CompletionRequest, options: ReliableOptions): Promise<CompletionResponse> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await llm.complete(request);
    } catch (error) {
      const retryable = error instanceof LLMProviderError && RETRYABLE.includes(error.status);
      if (!retryable || attempt >= options.retries) throw error;
      await options.wait(500 * 2 ** attempt);
    }
  }
}
