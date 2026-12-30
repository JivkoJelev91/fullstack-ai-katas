import request from "supertest";
import { beforeAll, expect, it } from "vitest";
import { createApp } from "./app";
import { testDb } from "./test-db";

let app: ReturnType<typeof createApp>;
beforeAll(async () => {
  app = createApp(await testDb());
});

it("saves a conversation and lists the newest first", async () => {
  const first = await request(app).post("/api/conversations").send({ title: "Trip to Lisbon" });
  expect(first.status).toBe(201);
  await request(app).post("/api/conversations").send({ title: "Recipes" });

  const list = await request(app).get("/api/conversations");
  expect(list.body.data.map((c: { title: string }) => c.title)).toEqual(["Recipes", "Trip to Lisbon"]);
});

it("refuses an empty title", async () => {
  const response = await request(app).post("/api/conversations").send({ title: "  " });
  expect(response.status).toBe(400);
  expect(response.body).toEqual({ error: "The title must be 1 to 100 characters" });
});
