import { describe, expect, it, vi } from "vitest";
import { retry } from "../../src/ai-basics/task19/task19";

const failing = (times: number) => vi.fn(async () => {
  if (times-- > 0) throw new Error("busy");
  return "ok";
});
const makeWait = () => vi.fn(async (_seconds: number) => {});

describe("BASIC-019", () => {
  it.each([
    [0, []],
    [2, [[1], [2]]],
  ])("fails %d times, then works", async (times, waits) => {
    const wait = makeWait();
    expect(await retry(failing(times), 3, wait)).toBe("ok");
    expect(wait.mock.calls, "the calls of wait").toEqual(waits);
  });

  it("throws the error after the last try", async () => {
    const call = failing(99);
    const wait = makeWait();
    await expect(retry(call, 3, wait)).rejects.toThrow("busy");
    expect(call).toHaveBeenCalledTimes(3);
    expect(wait.mock.calls, "the calls of wait").toEqual([[1], [2]]);
  });

  it.each([
    [1, 2, [[1]]],
    [4, 5, [[1], [2], [3], [4]]],
  ])("fails %d times with %d tries, and then works", async (times, tries, waits) => {
    const wait = makeWait();
    expect(await retry(failing(times), tries, wait)).toBe("ok");
    expect(wait.mock.calls).toEqual(waits);
  });

  it("doesn't wait when there is only one try", async () => {
    const call = failing(1);
    const wait = makeWait();
    await expect(retry(call, 1, wait)).rejects.toThrow("busy");
    expect([call.mock.calls.length, wait.mock.calls.length]).toEqual([1, 0]);
  });

  it("calls only once when it works", async () => {
    const call = failing(0);
    await retry(call, 3, makeWait());
    expect(call).toHaveBeenCalledTimes(1);
  });

  it("waits until wait() is done before it tries again", async () => {
    const order: string[] = [];
    let first = true;
    const call = vi.fn(async () => {
      order.push("call");
      if (first) {
        first = false;
        throw new Error("busy");
      }
      return "ok";
    });
    const wait = vi.fn(async (seconds: number) => {
      await new Promise((resolve) => setTimeout(resolve, 20));
      order.push("waited " + seconds);
    });
    expect(await retry(call, 3, wait)).toBe("ok");
    expect(order).toEqual(["call", "waited 1", "call"]);
  });

  it("throws the error of the last try", async () => {
    const errors = [new Error("first"), new Error("second"), new Error("third")];
    let index = 0;
    const call = vi.fn(async (): Promise<string> => {
      throw errors[index++]!;
    });
    await expect(retry(call, 3, makeWait())).rejects.toBe(errors[2]);
  });
});
