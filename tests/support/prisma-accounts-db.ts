import { PGlite } from "@electric-sql/pglite";
import { PrismaPGlite } from "pglite-prisma-adapter";
import { PrismaClient } from "../../src/generated/prisma/client";

// The table of the model Account in prisma/schema.prisma. A balance below 0 and every change of a locked account are refused.
const TABLES = `
  CREATE TABLE "Account" ("name" TEXT PRIMARY KEY, "balance" INTEGER NOT NULL CHECK ("balance" >= 0));
  CREATE TABLE "Locked" ("name" TEXT PRIMARY KEY);
  CREATE FUNCTION refuse_locked() RETURNS trigger AS $$
  BEGIN
    IF EXISTS (SELECT 1 FROM "Locked" WHERE "name" = OLD."name") THEN
      RAISE EXCEPTION 'the account "%" is locked', OLD."name";
    END IF;
    RETURN NEW;
  END $$ LANGUAGE plpgsql;
  CREATE TRIGGER refuse_locked BEFORE UPDATE ON "Account" FOR EACH ROW EXECUTE FUNCTION refuse_locked();
`;

export interface SampleAccounts {
  /** name → balance */
  accounts: Record<string, number>;
  /** The name of an account that the database refuses to change. */
  locked?: string;
}

/** A Prisma client on a fresh in-memory PostgreSQL with these accounts. No database to install or start. */
export async function createPrismaAccountsDb(sample: SampleAccounts): Promise<PrismaClient> {
  const pglite = await PGlite.create();
  await pglite.exec(TABLES);
  for (const [name, balance] of Object.entries(sample.accounts)) {
    await pglite.query(`INSERT INTO "Account" VALUES ($1, $2)`, [name, balance]);
  }
  if (sample.locked) await pglite.query(`INSERT INTO "Locked" VALUES ($1)`, [sample.locked]);
  const db = new PrismaClient({ adapter: new PrismaPGlite(pglite) });
  // The test results show the data of the example, not the inside of the client.
  return new Proxy(db, { get: (target, key) => (key === "toJSON" ? () => sample : Reflect.get(target, key, target)) });
}

/** The same, for a test that sends requests: the data is the first line of the test, above INPUT. */
export async function accountsDbOfTest(sample: SampleAccounts): Promise<PrismaClient> {
  (globalThis as { testLog?: string[] }).testLog?.push(`DATABASE before the request: ${JSON.stringify(sample)}`);
  return createPrismaAccountsDb(sample);
}
