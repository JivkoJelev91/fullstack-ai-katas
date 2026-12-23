// Makes the calls of an example on a new limiter and returns what every call returned (used by try.ts and the tests).
// You don't change this file.
import { createLimiter } from "./task11";

export function play(limit: number, calls: Array<[userId: string, now: number]>): boolean[] {
  const limiter = createLimiter(limit);
  return calls.map(([userId, now]) => limiter.allow(userId, now));
}
