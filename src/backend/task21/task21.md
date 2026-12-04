# Log Every Request

**Task ID:** BACKEND-021 · **Level:** 1 · **File:** `src/backend/task21/task21.ts` · **Tests:** `npm run test:backend:21`

When something breaks, the log shows what happened. One middleware writes a line for every request.

## Explanation

When the middleware starts, there is no response yet, so you don't know the status. Express tells you when the response is sent: `res.on("finish", ...)` runs your function at that moment.

## requestLogger(log)

**REQUIREMENT:** Return a middleware that lets every request through. When the response is finished, call `log` with the method, the path and the status.

| INPUT | OUTPUT: the call |
| --- | --- |
| `GET /hello` | `log({ method: "GET", path: "/hello", status: 200 })` |
| `GET /nothing` | `log({ method: "GET", path: "/nothing", status: 404 })` |
