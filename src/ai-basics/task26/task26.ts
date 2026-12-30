/**
 * BASIC-026: At Most N at Once
 * Specification: ./task26.md (in this folder)
 * Run the tests: npm run test:basics:26
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */

// Sends one question to the model: await ask(question) gives the answer.
export type Ask = (question: string) => Promise<string>;

// ============================================================================
// YOUR CODE: only inside this function.
// ask: sends one request to the model. questions: the questions, in order.
// limit: the most requests running at the same time.
// ask(question) without await sends the request and goes on at once.
// await Promise.all([...]) waits until all the Promises in the array are done.
// ============================================================================

export async function askAll(ask: Ask, questions: string[], limit: number): Promise<string[]> {
  throw new Error("Not implemented: askAll");
}
