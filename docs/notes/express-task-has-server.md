# express-task-has-server

> Every Express task ships server.ts + requests.http + dev:express:N script, and the starter says where initialNotes comes from (feedback)
> Пренесено от паметта на Claude на 2026-12-08.

Every new Express task gets `server.ts` (createApp(sampleNotes) with the spec's notes), `requests.http` (the spec's examples), a `dev:express:N` script in package.json, and a "Try it by hand" section in the spec. In createApp the comment says where `initialNotes` comes from (server.ts sampleNotes / the tests).

**Why:** EXPRESS-015 and 016 were made without them; the user couldn't find where the data comes from and had to ask several times. They were angry about repeating the same problems every morning.

The "Try it by hand" section itself must list every request as a table: full URL (INPUT), what happens, expected OUTPUT. Not only "send the requests in requests.http". On BACKEND-002 the user had to ask where `/conversations/xyz` came from and was angry about guessing how to reproduce the task.

**How to apply:** check the whole file list of the previous task in the same category and copy every kind of file before calling a task done. When the user asks "where is X", answer only that; don't add files unless asked. Related: [[task-quality-bar]], [[tests-show-input-output]]

**The "Try it by hand" table is never called INPUT/OUTPUT** (BACKEND-012, 2026-12-20): the function's INPUT/OUTPUT and a request table also headed INPUT | OUTPUT read as two different tasks, and the user asked which one has to return the result. The table headers are `Request you send | Response you get` (and a middle column with what the function returns when the server only wraps it), and the section starts with "This is not a second INPUT/OUTPUT". INPUT and OUTPUT are used only for the function.

**The "Try it by hand" table is never called INPUT/OUTPUT** (BACKEND-012, 2026-12-20): the function's INPUT/OUTPUT and a request table also headed INPUT | OUTPUT read as two different tasks, and the user asked which one has to return the result. The table headers are `Request you send | Response you get` (with a middle column showing what the function returns, when the server only wraps it), and the section starts with "This is not a second INPUT/OUTPUT". INPUT and OUTPUT are used only for the function.

**A route whose example depends on the client (it leaves, it waits) gets one client command per example** (user, 2026-12-22, BASIC-025): "close the response tab in requests.http" could not be done on purpose, so `user.signal.aborted` was always `false` by hand and the user could not test the task. Now `examples.ts` holds the examples (pieces + `leaveAfter`), `server.ts` serves `POST /chat?example=N` with the answer of Example N, and `client.ts` (`npm run client:<category>:N <example>`) plays the browser: prints every event and closes the connection where the example says. "Try it by hand" is a table: command → what the client shows. The server terminal shows only the user's console.log (user, 2026-12-22: the fake model's "(the model writes ...)" lines there were misleading, because the browser never got some of them). Use the same pattern for any example the user can't produce by clicking.

**The server gives exactly the OUTPUT of the examples** (user, 2026-12-29, BACKEND-035, "there must be no such mismatches"): Example 1 said `left` 1 and 2, the same request on `localhost:3000` gave 2 and 6, because `server.ts` had one more conversation. Correct code looked wrong. Rule for a task with a server and a database:
- All examples, `try.ts`, the tests and `server.ts` use one and the same database.
- When a request changes the data, `server.ts` makes a new database for every request, so the order doesn't matter.
- `requests.http` and the table in "Try it by hand" are the examples, with the same request and the same response, named "Example N".
- Before showing the task: start the server with a right solution, send every example and compare with OUTPUT.
