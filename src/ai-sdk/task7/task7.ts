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
// YOUR CODE: only inside createModels and answer.
// How a provider with your own names is made:
//   customProvider({ languageModels: { fast: ..., smart: ... } })
//   provider.languageModel("fast") gives the model with that name.
// ============================================================================

export function createModels(fast: LanguageModel, smart: LanguageModel): Models {
  throw new Error("Not implemented: createModels");
}

export async function answer(provider: Models, question: string): Promise<{ model: ModelName; text: string }> {
  throw new Error("Not implemented: answer");
}
