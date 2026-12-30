// Starts the server. The routes are in app.ts, so the tests can use them without a port.
import "dotenv/config";
import { modelName } from "./ai/model";
import { createApp } from "./app";
import { connect } from "./db";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is missing. See .env.example");

const port = Number(process.env.PORT ?? 3000);
createApp(connect(url)).listen(port, () => {
  console.log(`Server: http://localhost:${port}, model: ${modelName}`);
});
