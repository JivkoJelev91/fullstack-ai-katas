// Repro of WORK-001: asks the question of the customers and shows the sources and the answer.
// Run it: npm run try:work:1
import type { LLMClient } from "../../ai/shared/llm";
import { answerQuestion } from "../shop-assistant/assistant";

// A fake model that does what a real one does here: it answers from the first source that names a number of days.
const llm: LLMClient = {
  async complete(request) {
    const sources = request.messages[0]!.content.split("Sources:\n")[1] ?? "";
    const days = sources.match(/(\d+) days/)?.[1];
    return { text: days ? `You have ${days} days.` : "I don't know.", stopReason: "end", usage: { inputTokens: 412, outputTokens: 9 } };
  },
};

const question = "How many days do I have to return an item?";
const { answer, sources } = await answerQuestion(question, llm);
console.log("question:", question);
for (const source of sources) console.log(`source:   [${source.id}] ${JSON.stringify(source.text)}`);
console.log("answer:  ", answer);
console.log("EXPECTED: the first source is from 'returns' and has the 30 days sentence, the answer is 'You have 30 days.'");
