import { describe, expect, it } from "vitest";
import { retry } from "../../src/ai-basics/task19/task19";

// A call that throws this many times, then returns "ok" (the same as in try.ts).
const failing = (failures: number) => async () => {
  if (failures-- > 0) throw new Error("busy");
  return "ok";
};
const wait = async (_seconds: number) => {};

// The tests check only what retry returns or throws: the OUTPUT in task19.md.
describe("BASIC-019", () => {
  it("1. Example 1: throws on try 1 and 2, works on try 3", async () => {
    expect(await retry(failing(2), 3, wait)).toBe("ok");
  });

  it("2. Example 2: throws on try 1 to 4, works on try 5", async () => {
    expect(await retry(failing(4), 5, wait)).toBe("ok");
  });

  it("3. Example 3: always throws", async () => {
    await expect(retry(failing(Infinity), 3, wait)).rejects.toThrow("busy");
  });

  it("4. Example 4: throws the error of the last try", async () => {
    const errors = [new Error("first"), new Error("second"), new Error("third")];
    let index = 0;
    const call = async (): Promise<string> => {
      throw errors[index++]!;
    };
    await expect(retry(call, 3, wait)).rejects.toThrow("third");
  });

  it("5. works on try 1", async () => {
    expect(await retry(failing(0), 3, wait)).toBe("ok");
  });

  it("6. throws when the only try fails", async () => {
    await expect(retry(failing(1), 1, wait)).rejects.toThrow("busy");
  });
});
