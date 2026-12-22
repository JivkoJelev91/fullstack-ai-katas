// The examples of task25.md, shared by try.ts, server.ts and client.ts:
// what the model writes, and after how many events the browser closes the connection (undefined = it stays).
export const EXAMPLES: Record<number, { pieces: string[]; leaveAfter?: number }> = {
  1: { pieces: ["Hel", "lo", " wor", "ld"], leaveAfter: 2 },
  2: { pieces: ["Yes", ", ", "sure"] },
  3: { pieces: ["Ok", "!", " Bye"], leaveAfter: 1 },
};
