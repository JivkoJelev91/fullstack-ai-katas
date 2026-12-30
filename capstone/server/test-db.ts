// An empty database in memory for one test file, with all migrations applied.
import { PGlite } from "@electric-sql/pglite";
import { vector } from "@electric-sql/pglite-pgvector";
import fs from "node:fs";
import path from "node:path";
import { PrismaPGlite } from "pglite-prisma-adapter";
import { PrismaClient } from "./generated/prisma/client";

export async function testDb(): Promise<PrismaClient> {
  const pglite = await PGlite.create({ extensions: { vector } });
  const folder = "prisma/migrations";
  for (const name of fs.readdirSync(folder).sort()) {
    const file = path.join(folder, name, "migration.sql");
    if (fs.existsSync(file)) await pglite.exec(fs.readFileSync(file, "utf8"));
  }
  return new PrismaClient({ adapter: new PrismaPGlite(pglite) });
}
