import type { Express } from "express";
import request from "supertest";

export type Sent = [method: "GET" | "POST" | "DELETE", path: string, options?: { user?: string; body?: object }];

/** Sends one request to the app, with the header x-user-id when there is a user. */
export async function send(app: Express, [method, path, { user, body } = {}]: Sent): Promise<{ status: number; body: unknown }> {
  let sending = method === "GET" ? request(app).get(path) : method === "POST" ? request(app).post(path) : request(app).delete(path);
  if (user) sending = sending.set("x-user-id", user);
  const response = await (body ? sending.send(body) : sending);
  return { status: response.status, body: response.body };
}

/** Sends the requests one after another. Returns every response, in order. */
export async function sendAll(app: Express, requests: Sent[]): Promise<Array<{ status: number; body: unknown }>> {
  const responses = [];
  for (const sent of requests) responses.push(await send(app, sent));
  return responses;
}
