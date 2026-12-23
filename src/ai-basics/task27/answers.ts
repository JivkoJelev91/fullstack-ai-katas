// The fake prompt versions of the examples in task27.md (used by try.ts and the tests). You don't change this file.
import type { Answer } from "./task27";

/**
 * A prompt version that answers from this table: question → answer.
 * A question that is not in the table → "I don't know".
 * The same question a second time → "asked twice: <question>", so asking twice shows up in the count.
 */
export function answersFrom(table: Record<string, string>): Answer {
  const asked = new Set<string>();
  return async (question) => {
    if (asked.has(question)) return `asked twice: ${question}`;
    asked.add(question);
    return table[question] ?? "I don't know";
  };
}
