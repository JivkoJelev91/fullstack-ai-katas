import { defineConfig } from "vitest/config";
import { logCalls } from "./tests/support/log-calls-plugin.ts";

export default defineConfig({
  plugins: [logCalls()],
  test: {
    reporters: ["./tests/support/reporter.ts"],
    includeTaskLocation: true,
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          environment: "node",
          include: ["tests/**/*.test.ts"],
          exclude: ["tests/postgresql-prisma/**"],
          setupFiles: ["./tests/support/record-requests.ts", "./tests/support/log-calls.ts"],
          testTimeout: 2_000,
        },
      },
      {
        extends: true,
        test: {
          name: "database",
          environment: "node",
          include: ["tests/postgresql-prisma/**/*.test.ts"],
          globalSetup: ["./tests/support/db-global-setup.ts"],
          // Database test files share one test database, so they run one at a time.
          fileParallelism: false,
          testTimeout: 20_000,
          hookTimeout: 60_000,
        },
      },
    ],
  },
});
