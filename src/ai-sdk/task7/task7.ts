/**
 * SDK-007: A Cheap Model for Short Questions
 * Specification: ./task7.md (in this folder)
 * Run the tests: npm run test:sdk:7
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { customProvider, generateText, type LanguageModel } from "ai";

const LONG_QUESTION = 100; // longer than 100 characters → the smart model

export type ModelName = "fast" | "smart";

/** A provider with your own model names. */
export interface Models {
  languageModel(name: ModelName): LanguageModel;
}

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here.
// Your code goes only in answer, at the bottom of the file.
// ============================================================================

/** Puts the two models under your own names. provider.languageModel("fast") gives the first one back. */
export function createModels(fast: LanguageModel, smart: LanguageModel): Models {
  return customProvider({ languageModels: { fast, smart } });
}

// ============================================================================
// YOUR CODE: only inside this function.
// provider: the two models by name; provider.languageModel(name) gives the model for generateText.
// question: what the user asks.
// ============================================================================

export async function answer(
  provider: Models,
  question: string,
): Promise<{ model: ModelName; text: string }> {
  const model = question.length <= LONG_QUESTION ? "fast" : "smart";
  const { text } = await generateText({
    model: provider.languageModel(model),
    prompt: question,
  });
  return {
    model,
    text,
  };
}
