import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../../src/ai-sdk/task4/task4";
import { sdkStreamModel } from "../support/mock-ai-sdk";

describe("SDK-004", () => {
  it("sends the whole text", async () => {
    const response = await request(createApp(sdkStreamModel("Hel", "lo"))).post("/chat").send({ prompt: "Say hello" });
    expect(response.status).toBe(200);
    expect(response.text).toBe("Hello");
    expect(response.headers["content-type"]).toContain("text/plain");
  });

  it("sends the text in pieces", async () => {
    const response = await request(createApp(sdkStreamModel("Hel", "lo"))).post("/chat").send({ prompt: "Say hello" });
    expect(response.headers["transfer-encoding"], "use res.write for every piece, not one res.send").toBe("chunked");
  });

  it("sends the prompt to the model", async () => {
    const model = sdkStreamModel("Hello");
    await request(createApp(model)).post("/chat").send({ prompt: "Say hello" });
    expect(JSON.stringify(model.doStreamCalls[0]?.prompt)).toContain("Say hello");
  });

  it("returns 400 without a prompt", async () => {
    const model = sdkStreamModel("Hello");
    const response = await request(createApp(model)).post("/chat").send({});
    expect(response.status).toBe(400);
    expect(model.doStreamCalls).toHaveLength(0);
  });
});
