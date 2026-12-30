/**
 * BASIC-030: At Most N at Once: p-limit
 * Specification: ./task30.md (in this folder)
 * Run the tests: npm run test:basics:30
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import pLimit from "p-limit";

// Sends one question to the model: await ask(question) gives the answer.
export type Ask = (question: string) => Promise<string>;

// ============================================================================
// YOUR CODE: only inside this function.
// ask: sends one request to the model. questions: the questions, in order.
// limit: the most requests running at the same time.
// run (ready): run(() => ask(question)) sends the question when there is a free place.
// await Promise.all([...]) waits for several Promises and gives their answers.
// ============================================================================

export async function askAll(ask: Ask, questions: string[], limit: number): Promise<string[]> {
  const run = pLimit(limit);

  const group = [];
  for (let i = 0; i < questions.length; i++) {
    const answer = run(() => ask(questions[i]!));
    group.push(answer);
  }

  const output = await Promise.all(group);
  console.log(output);
  return output;
}
