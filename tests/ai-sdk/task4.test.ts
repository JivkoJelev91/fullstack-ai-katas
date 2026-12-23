import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../../src/ai-sdk/task4/task4";
import { sdkStreamModelWhen } from "../support/mock-ai-sdk";

// Tests 1-4 are the examples in task4.md, with the same data. Every test checks only the response.
// The fake model streams the pieces only for the given prompt; for another prompt it streams "the model got: ...".
describe("SDK-004", () => {
  it("1. Example 1: \"Say hello\" → 200, text/plain, chunked, Hello", async () => {
    const response = await request(createApp(sdkStreamModelWhen("Say hello", "Hel", "lo"))).post("/chat").send({ prompt: "Say hello" });
    expect(response.status).toBe(200);
    expect(response.headers["content-type"]).toContain("text/plain");
    expect(response.headers["transfer-encoding"], "use res.write for every piece, not one res.send").toBe("chunked");
    expect(response.text).toBe("Hello");
  });

  it("2. Example 2: { prompt: \"\" } → 400 { error }", async () => {
    const response = await request(createApp(sdkStreamModelWhen("Hi", "Hi"))).post("/chat").send({ prompt: "" });
    expect(response.status).toBe(400);
    expect(typeof response.body.error, "the body must be { \"error\": \"<any message>\" }").toBe("string");
  });

  it("3. Example 3: { } → 400 { error }", async () => {
    const response = await request(createApp(sdkStreamModelWhen("Hi", "Hi"))).post("/chat").send({});
    expect(response.status).toBe(400);
    expect(typeof response.body.error, "the body must be { \"error\": \"<any message>\" }").toBe("string");
  });

  it("4. Example 4: \"Count to two\" → 200, text/plain, chunked, one two", async () => {
    const response = await request(createApp(sdkStreamModelWhen("Count to two", "one ", "two"))).post("/chat").send({ prompt: "Count to two" });
    expect(response.status).toBe(200);
    expect(response.headers["content-type"]).toContain("text/plain");
    expect(response.headers["transfer-encoding"], "use res.write for every piece, not one res.send").toBe("chunked");
    expect(response.text).toBe("one two");
  });
});
