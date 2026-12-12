/**
 * BACKEND-007: Authentication Middleware
 * Specification: ./task7.md (in this folder)
 * Run the tests: npm run test:backend:7
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import express, { type Express, type RequestHandler } from "express";

export interface AuthUser {
  id: string;
  email: string;
}

export interface TokenVerifier {
  /** Resolves to the user for a valid token, or null for an invalid one. */
  verify(token: string): Promise<AuthUser | null>;
}

export function requireAuth(verifier: TokenVerifier): RequestHandler {
  return async (req, res, next) => {
    const token = req.header("authorization");
    const [authorization, processToken] = token?.split(" ") ?? [];

    if (authorization !== "Bearer" || !processToken) {
      res.status(401).send({ error: "Missing Token!" });
      return;
    }

    const verifiedUser = await verifier.verify(processToken);
    if (!verifiedUser) {
      res.status(401).send({ error: "Token not verified!" });
      return;
    }

    res.locals.user = verifiedUser;
    next();
  };
}

// verifier comes from the caller: ./server.ts (npm run dev:backend:7) or the tests in tests/backend/task7.test.ts.
export function createApp(verifier: TokenVerifier): Express {
  const app = express();
  app.use(express.json());

  app.get("/me", requireAuth(verifier), (req, res) => {
    res.json(res.locals.user);
  });

  return app;
}
