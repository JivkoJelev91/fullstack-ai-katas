/**
 * AI-005: Ask Another Model
 * Specification: ./task5.md (in this folder)
 * Run the tests: npm run test:ai:5
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { LLMClient } from "../shared/llm";

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here.
// Your code goes only in askAny, at the bottom of the file.
// ============================================================================

// Ready: asks one model `question`.
// `await ask(model, question)` gives the model's text, or throws the model's error if the model is down.
async function ask(model: LLMClient, question: string): Promise<string> {
  const answer = await model.complete({ model: "claude-haiku-5-5", maxTokens: 200, messages: [{ role: "user", content: question }] });
  return answer.text;
}

// ============================================================================
// YOUR CODE: only inside this function.
// question: the user's question. models: the models, in order (console.log(models[i]) shows its name and what it does).
// Ask a model only with `await ask(model, question)`. Don't use `complete` yourself: `ask` calls it for you.
// ============================================================================

export async function askAny(question: string, models: LLMClient[]): Promise<string> {
  let err;
  for(let i = 0; i < models.length; i++){
    try {
      return await ask(models[i]!, question)
    }
    catch(error){
      err = error;
    }
  }

  throw err;
}
