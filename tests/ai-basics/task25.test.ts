import { describe, expect, it } from "vitest";
import { relay } from "../../src/ai-basics/task25/task25";

/** A fake model stream that remembers how many pieces were read and whether it was closed. */
function modelStream(pieces: string[]) {
  const state = { read: 0, closed: false };
  async function* stream() {
    try {
      for (const piece of pieces) {
        state.read++;
        yield piece;
      }
    } finally {
      state.closed = true;
    }
  }
  return { stream: stream(), state };
}

describe("BASIC-025", () => {
  it("stops when the user leaves", async () => {
    const { stream, state } = modelStream(["Hel", "lo", " wor", "ld"]);
    const user = new AbortController();
    const sent: string[] = [];
    const send = (piece: string) => {
      sent.push(piece);
      if (piece === "lo") user.abort();
    };
    expect(await relay(stream, send, user.signal)).toBe("stopped");
    expect(sent).toEqual(["Hel", "lo"]);
    expect(state.read, "pieces read from the model").toBe(3);
    expect(state.closed, "the stream must be closed").toBe(true);
  });

  it("sends every piece when the user stays", async () => {
    const { stream } = modelStream(["Hel", "lo", " wor", "ld"]);
    const sent: string[] = [];
    expect(await relay(stream, (piece) => sent.push(piece), new AbortController().signal)).toBe("done");
    expect(sent).toEqual(["Hel", "lo", " wor", "ld"]);
  });

  it("sends nothing when the user has already left", async () => {
    const { stream, state } = modelStream(["a", "b"]);
    const sent: string[] = [];
    expect(await relay(stream, (piece) => sent.push(piece), AbortSignal.abort())).toBe("stopped");
    expect(sent).toEqual([]);
    expect(state.read, "pieces read from the model").toBeLessThanOrEqual(1);
  });

  it.each([
    [1, ["a"]],
    [2, ["a", "b"]],
    [4, ["a", "b", "c", "d"]],
  ])("the user leaves after %d pieces", async (after, expected) => {
    const { stream, state } = modelStream(["a", "b", "c", "d", "e"]);
    const user = new AbortController();
    const sent: string[] = [];
    const result = await relay(stream, (piece) => { sent.push(piece); if (sent.length === after) user.abort(); }, user.signal);
    expect(result).toBe("stopped");
    expect(sent).toEqual(expected);
    expect(state.closed).toBe(true);
  });

  it("returns done for an empty stream", async () => {
    const { stream } = modelStream([]);
    expect(await relay(stream, () => {}, new AbortController().signal)).toBe("done");
  });
});
