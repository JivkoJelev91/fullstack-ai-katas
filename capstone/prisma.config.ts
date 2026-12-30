import "dotenv/config";
import { defineConfig } from "prisma/config";

const url = process.env.DATABASE_URL ?? "postgresql://placeholder:placeholder@127.0.0.1:5433/placeholder";
const isLocal = url.includes("127.0.0.1:5433");

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: {
    url,
    // "npm run db:change" tries the changes in this empty database first. scripts/dev.mjs starts it too.
    ...(isLocal && { shadowDatabaseUrl: url.replace("5433", "5434") }),
  },
});
