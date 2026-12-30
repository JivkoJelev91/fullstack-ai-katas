/**
 * AI-002: Don't Wait Forever
 * Specification: ./task2.md (in this folder)
 * Run the tests: npm run test:ai:2
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here.
// Your code goes only in withTimeout, at the bottom of the file.
// ============================================================================

// Ready: a fake model. It answers `text` after `answerAfterMs` milliseconds, or never if `answerAfterMs` is null.
function askModel(text: string, answerAfterMs: number | null): Promise<string> {
  return new Promise((resolve) => {
    if (answerAfterMs !== null) setTimeout(() => resolve(text), answerAfterMs);
  });
}

// Ready: a timer. It fails with Error("Too slow") after `ms` milliseconds.
function tooSlowAfter(ms: number): Promise<never> {
  const timer = new Promise<never>((_resolve, reject) => {
    setTimeout(() => reject(new Error("Too slow")), ms);
  });
  timer.catch(() => {}); // so Node doesn't print "Unhandled error" when nobody waits for the timer
  return timer;
}

// ============================================================================
// YOUR CODE: only inside this function.
// ============================================================================

export async function withTimeout(text: string, answerAfterMs: number | null, ms: number): Promise<string> {
  const answer = askModel(text, answerAfterMs); // finishes with `text` after answerAfterMs ms (never if null)
  const timer = tooSlowAfter(ms); // fails with Error("Too slow") after ms ms

  throw new Error("Not implemented: withTimeout");
}
