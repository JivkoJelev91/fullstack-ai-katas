# express-task-has-server

> Every Express task ships server.ts + requests.http + dev:express:N script, and the starter says where initialNotes comes from (feedback)
> Пренесено от паметта на Claude на 2026-12-08.

Every new Express task gets `server.ts` (createApp(sampleNotes) with the spec's notes), `requests.http` (the spec's examples), a `dev:express:N` script in package.json, and a "Try it by hand" section in the spec. In createApp the comment says where `initialNotes` comes from (server.ts sampleNotes / the tests).

**Why:** EXPRESS-015 and 016 were made without them; the user couldn't find where the data comes from and had to ask several times. They were angry about repeating the same problems every morning.

The "Try it by hand" section itself must list every request as a table: full URL (INPUT), what happens, expected OUTPUT. Not only "send the requests in requests.http". On BACKEND-002 the user had to ask where `/conversations/xyz` came from and was angry about guessing how to reproduce the task.

**How to apply:** check the whole file list of the previous task in the same category and copy every kind of file before calling a task done. When the user asks "where is X", answer only that; don't add files unless asked. Related: [[task-quality-bar]], [[tests-show-input-output]]
