// Remembers every HTTP request a test sends and what came back, so the reporter can show them as INPUT and OUTPUT.
import supertest from "supertest";
import { beforeEach } from "vitest";

interface SentRequest {
  method: string;
  url: string;
  _data?: unknown;
  header?: Record<string, string>;
  assert: (error: unknown, response: { status?: number; text?: string } | undefined, callback: unknown) => unknown;
}

let requests: string[] = [];

beforeEach(({ task }) => {
  requests = [];
  (task.meta as { requests?: string[] }).requests = requests;
  (globalThis as { testLog?: string[] }).testLog = requests;
});

const cut = (text: string) => (text.length > 300 ? `${text.slice(0, 300)}…` : text);

const prototype = (supertest as unknown as { Test: { prototype: SentRequest } }).Test.prototype;
const original = prototype.assert;
prototype.assert = function (this: SentRequest, error, response, callback) {
  const path = this.url.replace(/^https?:\/\/[^/]+/, "");
  const body = this._data === undefined ? "" : ` ${cut(JSON.stringify(this._data))}`;
  const headers = Object.entries(this.header ?? {}).filter(([name]) => !/^(content-type|accept)$/i.test(name));
  const who = headers.length ? ` (${headers.map(([name, value]) => `${name}: ${value}`).join(", ")})` : "";
  requests.push(`INPUT:  ${this.method} ${path}${body}${who}`);
  const answer = response?.text ? ` ${cut(response.text)}` : "";
  requests.push(`OUTPUT: ${response?.status ?? "no response"}${answer}`);
  return original.call(this, error, response, callback);
};
