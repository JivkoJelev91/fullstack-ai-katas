// Runs the questions of an example (used by try.ts and the tests). You don't change this file.
import { askOnce } from "./task3";

/**
 * `running` starts with these questions, each with a promise of its ready answer.
 * Every round is a list of questions asked at the same moment (all at once); the next round starts when the round before is answered.
 * `ask` waits 10 ms and answers "answer to <question> (call N)", where N is which call it was.
 * With `firstCall`, call 1 throws this error instead (Example 6). Its place in the result is the error itself.
 * Returns what every call of askOnce returned, round by round.
 */
export async function play(start: Array<[question: string, answer: string]>, rounds: string[][], firstCall?: Error) {
  const running = new Map(start.map(([question, answer]) => [question, Promise.resolve(answer)] as [string, Promise<string>]));
  let calls = 0;
  const ask = async (question: string) => {
    const call = ++calls;
    await new Promise((resolve) => setTimeout(resolve, 10));
    if (call === 1 && firstCall) throw firstCall;
    return `answer to ${question} (call ${call})`;
  };
  const answers: Array<Array<string | Error>> = [];
  const failed = (error: unknown) => {
    if (firstCall && error === firstCall) return firstCall;
    throw error;
  };
  for (const round of rounds) answers.push(await Promise.all(round.map((question) => askOnce(question, running, ask).catch(failed))));
  return answers;
}
