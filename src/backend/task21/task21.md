# Log Every Request

**Task ID:** BACKEND-021 · **File:** `src/backend/task21/task21.ts` · **Tests:** `npm run test:backend:21`

## REQUIREMENT

Write `requestLogger(log)`: a middleware that lets every request through and, when the response is finished, calls `log({ method, path, status })`. At the start there is no status yet; `res.on("finish", ...)` runs your function when the response is sent.

## Example 1

```text
INPUT:  log = saves every entry it gets
        GET /hello   (the route answers 200)
OUTPUT: log({ method: "GET", path: "/hello", status: 200 })
```

## Example 2

```text
INPUT:  log = same as Example 1
        GET /nothing   (no such route)
OUTPUT: log({ method: "GET", path: "/nothing", status: 404 })
```
