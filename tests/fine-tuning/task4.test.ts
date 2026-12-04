import { describe, expect, it, vi } from "vitest";
import { waitForModel, type Job } from "../../src/fine-tuning/task4/task4";

const jobs = (...statuses: Job["status"][]) => async (): Promise<Job> => {
  const status = statuses.shift();
  if (!status) throw new Error("getJob was called too many times");
  return { status, model: status === "done" ? "my-model" : "" };
};

describe("FT-004", () => {
  it("waits until the model is ready", async () => {
    const wait = vi.fn(async () => {});
    expect(await waitForModel(jobs("running", "running", "done"), wait)).toBe("my-model");
    expect(wait).toHaveBeenCalledTimes(2);
  });

  it("throws when the training fails", async () => {
    const wait = vi.fn(async () => {});
    await expect(waitForModel(jobs("running", "failed"), wait)).rejects.toThrow("Training failed");
    expect(wait).toHaveBeenCalledTimes(1);
  });

  it.each([0, 1, 5])("waits %d times", async (times) => {
    const wait = vi.fn(async () => {});
    expect(await waitForModel(jobs(...Array(times).fill("running"), "done"), wait)).toBe("my-model");
    expect(wait).toHaveBeenCalledTimes(times);
  });

  it("doesn't wait when the training has already failed", async () => {
    const wait = vi.fn(async () => {});
    await expect(waitForModel(jobs("failed"), wait)).rejects.toThrow("Training failed");
    expect(wait).not.toHaveBeenCalled();
  });
});
