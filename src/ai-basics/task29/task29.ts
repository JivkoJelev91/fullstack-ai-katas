/**
 * BASIC-029: At Most N at Once: Groups
 * Specification: ./task29.md (in this folder)
 * Run the tests: npm run test:basics:29
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */

// Sends one question to the model: await ask(question) gives the answer.
export type Ask = (question: string) => Promise<string>;

// ============================================================================
// YOUR CODE: only inside this function.
// ask: sends one request to the model. questions: the questions, in order.
// limit: the most requests running at the same time.
// await Promise.all([...]) waits for several Promises and gives their answers.
// ============================================================================

export async function askAll(ask: Ask, questions: string[], limit: number): Promise<string[]> {

  const group = [];
  const output = [];
  for(let i = 0; i <questions.length; i++){
      const answer = ask(questions[i]!);
      group.push(answer)
      if(group.length === limit){
        const answers = await Promise.all(group);
        output.push(...answers)
        group.length = 0;
      }
  }

  const lastAnswers = await Promise.all(group);
  output.push(...lastAnswers)

  return output;
}
