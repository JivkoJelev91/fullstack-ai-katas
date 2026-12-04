// Remembers every HTTP request a test sends, so the reporter can show them as INPUT when the test fails.
import supertest from "supertest";
import { beforeEach } from "vitest";

interface SentRequest {
  method: string;
  url: string;
  _data?: unknown;
  header?: Record<string, string>;
  assert: (error: unknown, response: { status?: number } | undefined, callback: unknown) => unknown;
}

let requests: string[] = [];

beforeEach(({ task }) => {
  requests = [];
  (task.meta as { requests?: string[] }).requests = requests;
});

const prototype = (supertest as unknown as { Test: { prototype: SentRequest } }).Test.prototype;
const original = prototype.assert;
prototype.assert = function (this: SentRequest, error, response, callback) {
  const path = this.url.replace(/^https?:\/\/[^/]+/, "");
  const data = this._data === undefined ? "" : ` ${JSON.stringify(this._data)}`;
  const body = data.length > 300 ? `${data.slice(0, 300)}…` : data;
  const headers = Object.entries(this.header ?? {}).filter(([name]) => !/^(content-type|accept)$/i.test(name));
  const who = headers.length ? ` (${headers.map(([name, value]) => `${name}: ${value}`).join(", ")})` : "";
  requests.push(`${this.method} ${path}${body}${who} → ${response?.status ?? "no response"}`);
  return original.call(this, error, response, callback);
};
