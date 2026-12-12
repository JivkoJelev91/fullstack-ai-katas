import type { ErrorRequestHandler } from "express";
import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import { createApp, type AuthUser } from "../../src/backend/task7/task7";
import { expectError, expectStatus } from "../support/http";

const ana: AuthUser = { id: "u1", email: "ana@example.com" };

function makeVerifier() {
  const verify = vi.fn(async (token: string) => (token === "good-token" ? ana : null)).mockName("verify");
  return { verify };
}

/** The app, plus the errors Express reports after the answer, such as a second answer to the same request. */
function makeApp(verifier: ReturnType<typeof makeVerifier>) {
  const app = createApp(verifier);
  const errors: string[] = [];
  const collect: ErrorRequestHandler = (error, _req, _res, next) => {
    errors.push(error instanceof Error ? error.message : String(error));
    next(error);
  };
  app.use(collect);
  return { app, errors };
}

/** Waits a moment, so code that runs after the answer has finished. */
const settle = () => new Promise((resolve) => setTimeout(resolve, 50));

describe("BACKEND-007", () => {
  describe("requireAuth", () => {
    it("lets a valid token through and sets res.locals.user", async () => {
      const verifier = makeVerifier();
      const res = await request(createApp(verifier)).get("/me").set("Authorization", "Bearer good-token");
      expectStatus(res, 200, "A valid token must reach the /me handler.");
      expect(res.body, "/me returns res.locals.user, which must be the verified user").toEqual(ana);
      expect(verifier.verify, 'verify must be called with only the token, "good-token"').toHaveBeenCalledWith("good-token");
    });

    it("returns 401 without an Authorization header", async () => {
      const verifier = makeVerifier();
      const { app, errors } = makeApp(verifier);
      const res = await request(app).get("/me");
      expectError(res, 401, "A request without a token must return 401.");
      expect(verifier.verify, "There is no token, so verify must not be called").not.toHaveBeenCalled();
      await settle();
      expect(errors, "After the 401 the middleware must stop; it went on and answered a second time").toEqual([]);
    });

    it("returns 401 for a scheme other than Bearer", async () => {
      const verifier = makeVerifier();
      const res = await request(createApp(verifier)).get("/me").set("Authorization", "Basic YW5hOnB3");
      expectError(res, 401, '"Basic ..." is not a Bearer token and must return 401.');
      expect(verifier.verify, '"Basic ..." has no Bearer token, so verify must not be called').not.toHaveBeenCalled();
    });

    it("returns 401 for an empty token", async () => {
      const verifier = makeVerifier();
      const res = await request(createApp(verifier)).get("/me").set("Authorization", "Bearer ");
      expectError(res, 401, '"Bearer " with no token must return 401.');
      expect(verifier.verify, "An empty token must not be sent to verify").not.toHaveBeenCalled();
    });

    it("returns 401 when the verifier rejects the token", async () => {
      const verifier = makeVerifier();
      const { app, errors } = makeApp(verifier);
      const res = await request(app).get("/me").set("Authorization", "Bearer expired-token");
      expectError(res, 401, "verify returned null, so the request must return 401.");
      expect(verifier.verify, 'verify must be called with only the token, "expired-token"').toHaveBeenCalledWith("expired-token");
      await settle();
      expect(errors, "After the 401 the middleware must stop; it went on and answered a second time").toEqual([]);
    });
  });

  it.each(["Bearer", "Token good-token", "good-token"])("returns 401 for the header %s", async (header) => {
    const verifier = makeVerifier();
    expectError(await request(createApp(verifier)).get("/me").set("Authorization", header), 401, "The header must be: Bearer <token>.");
    expect(verifier.verify, "There is no Bearer token, so verify must not be called").not.toHaveBeenCalled();
  });
});
