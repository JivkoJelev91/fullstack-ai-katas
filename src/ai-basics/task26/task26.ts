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
  const output: string[] = [];
  let next = limit; // the first question that is not sent yet

  // Sends one question and waits for its answer. Then there is a free place, so it sends the next one.
  async function send(i: number): Promise<void> {
    console.log("send  ", questions[i]);
    output[i] = await ask(questions[i]!);
    console.log("answer", output[i]);

    if (next < questions.length) {
      const following = next;
      next++;
      await send(following);
    }
  }

  // Send the first `limit` questions together: no await before send.
  const sent: Promise<void>[] = [];
  for (let i = 0; i < questions.length; i++) {
    if (i < limit) {
      sent.push(send(i));
    }
  }

  await Promise.all(sent);
  return output;
}

// My first version: it sends the first `limit` questions together.
//
// export async function askAll(ask: Ask, questions: string[], limit: number): Promise<string[]> {
//   // throw new Error("Not implemented: askAll");
//   const output = [];
//   for(let i = 0; i < questions.length; i++){
//     if(i < limit){
//       const answer = ask(questions[i]!);
//       output.push(answer);
//     }
//
//   }
//
//   console.log(output)
//
//
// }
