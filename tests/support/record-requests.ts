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

/** Where the OUTPUT line of a sent request is, so the answer can replace it. */
interface Logged {
  log: string[];
  at: number;
}
type Sent = SentRequest & { __logged?: Logged; end: (...args: unknown[]) => unknown };

const NO_RESPONSE =
  "OUTPUT: no response. The app never answered: no res.status(...).json(...) or res.send(...), and no next(). The test waits until it times out.";

const prototype = (supertest as unknown as { Test: { prototype: Sent } }).Test.prototype;

// The INPUT is written when the request is sent, so a request that never gets an answer is shown too.
const originalEnd = prototype.end;
prototype.end = function (this: Sent, ...args: unknown[]) {
  const path = this.url.replace(/^https?:\/\/[^/]+/, "");
  const body = this._data === undefined ? "" : ` ${cut(JSON.stringify(this._data))}`;
  const headers = Object.entries(this.header ?? {}).filter(([name]) => !/^(content-type|accept)$/i.test(name));
  const who = headers.length ? ` (${headers.map(([name, value]) => `${name}: ${value}`).join(", ")})` : " (no headers)";
  requests.push(`INPUT:  ${this.method} ${path}${body}${who}`, NO_RESPONSE);
  this.__logged = { log: requests, at: requests.length - 1 };
  return originalEnd.apply(this, args);
};

const original = prototype.assert;
prototype.assert = function (this: Sent, error, response, callback) {
  const answer = response?.text ? ` ${cut(response.text)}` : "";
  const output = `OUTPUT: ${response?.status ?? "no response"}${answer}`;
  if (this.__logged) this.__logged.log[this.__logged.at] = output;
  else requests.push(output);
  return original.call(this, error, response, callback);
};
