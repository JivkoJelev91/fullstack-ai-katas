/**
 * FT-001: Prompting, RAG or Fine-Tuning
 * Specification: ./task1.md (in this folder)
 * Run the tests: npm run test:ft:1
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface UseCase {
  factsChange: boolean;
  ownStyle: boolean;
  examples: number;
}

export function recommend(useCase: UseCase): "both" | "rag" | "fine-tuning" | "prompting" {
  throw new Error("Not implemented: recommend");
}
