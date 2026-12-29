# Log Every Request

**Task ID:** BACKEND-021 · **File:** `src/backend/task21/task21.ts` · **Tests:** `npm run test:backend:21` · **Try:** F5 or `npm run try:backend:21`

## REQUIREMENT

Write `requestLogger(log)`: an Express middleware that lets every request through (`next()`) and, when the response is finished, calls `log({ method, path, status })` once.

- At the start of the request there is no status yet. `res.on("finish", () => { ... })` runs your function when the response has been sent; then `res.statusCode` is the status.
- `method` is `req.method`, `path` is `req.path` (without `?...`).

The app of the examples (`play.ts`) uses your middleware and has three routes: `GET /hello` → 200, `POST /notes` → 201, `DELETE /notes` → 403; any other route is 404. Each example sends the requests one after another, and OUTPUT is every entry that `log` got, in order.

## Example 1

```text
INPUT:  requests = ["GET /hello"]
OUTPUT: [ { method: "GET", path: "/hello", status: 200 } ]
```

**Explanation:** the route answers 200, so the entry has status 200.

## Example 2

```text
INPUT:  requests = ["GET /nothing"]
OUTPUT: [ { method: "GET", path: "/nothing", status: 404 } ]
```

**Explanation:** there is no such route; Express answers 404 after your middleware, and the log has the real status.

## Example 3

```text
INPUT:  requests = ["POST /notes"]
OUTPUT: [ { method: "POST", path: "/notes", status: 201 } ]
```

**Explanation:** this route answers 201, and the entry has the same status.

## Example 4

```text
INPUT:  requests = ["DELETE /notes", "POST /notes"]
OUTPUT: [ { method: "DELETE", path: "/notes", status: 403 },
          { method: "POST", path: "/notes", status: 201 } ]
```

**Explanation:** one entry for every request, in order.

## Example 5

```text
INPUT:  requests = ["GET /hello?name=ann"]
OUTPUT: [ { method: "GET", path: "/hello", status: 200 } ]
```

**Explanation:** `path` has no `?name=ann`.

If a request gets no answer in 2 seconds (`next()` was not called), `play.ts` adds `{ method, path, status: -1, note: "no response in 2 seconds: did you call next()?" }` to OUTPUT.

## See your logs

Put `console.log` anywhere in `task21.ts`, then run `npm run try:backend:21` (or open `task21.ts` and press **F5**). It runs Example 1 once and shows only your `console.log` (and the error, if one is thrown). For another example, add its number: `npm run try:backend:21 2`.

## Try it by hand

This is not a second INPUT/OUTPUT: it is the same app on a real port. Run `npm run dev:backend:21` and send the requests in `requests.http`. Every entry your logger gives to `log` is printed in the server terminal.

| Request you send | Response you get | Server terminal |
| --- | --- | --- |
| `GET http://localhost:3000/hello` | 200 `{ "hello": "world" }` | `log got: { method: 'GET', path: '/hello', status: 200 }` |
| `GET http://localhost:3000/nothing` | 404 | `log got: { method: 'GET', path: '/nothing', status: 404 }` |
| `POST http://localhost:3000/notes` | 201 `{ "saved": true }` | `log got: { method: 'POST', path: '/notes', status: 201 }` |
| `DELETE http://localhost:3000/notes` | 403 `{ "error": "not allowed" }` | `log got: { method: 'DELETE', path: '/notes', status: 403 }` |
| `GET http://localhost:3000/hello?name=ann` | 200 `{ "hello": "world" }` | `log got: { method: 'GET', path: '/hello', status: 200 }` |
