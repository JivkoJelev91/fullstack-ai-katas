/**
 * BASIC-022: Finish a Cut-Off Answer
 * Specification: ./task22.md (in this folder)
 * Run the tests: npm run test:basics:22
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import type { ChatMessage, LLMClient } from "../../ai/shared/llm";

const MODEL = "claude-haiku-5-5";
const MAX_TOKENS = 50; // the model writes at most 50 tokens per call
const TEMPERATURE = 0; // 0 = (almost) the same answer every time
const MAX_CALLS = 3; // never call the model more than 3 times

// const answer = await llm.complete({ model, messages, maxTokens, temperature });
// answer.text is the text, answer.stopReason is "end" or "max_tokens"
export async function askUntilDone(
  llm: LLMClient,
  question: string,
): Promise<string> {
  const messages: ChatMessage[] = [{ role: "user", content: question }];
  let str = '';

  for(let i = 0; i < MAX_CALLS; i++){
    const answer = await llm.complete({
      model: MODEL,
      messages,
      maxTokens: MAX_TOKENS,
      temperature: TEMPERATURE,
    });
  
    if(answer.stopReason === 'max_tokens'){
      messages.push({ role: 'assistant', content: answer.text})
      messages.push({ role: 'user', content: 'Continue'})
      str += answer.text;
      continue;
    }else {
      str += answer.text;
      return str;
    }
  }
  return str;
}
