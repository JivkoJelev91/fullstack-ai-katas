/**
 * BACKEND-008: Sign a JSON Web Token (HS256)
 * Specification: ./task8.md (in this folder)
 * Run the tests: npm run test:backend:8
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { createHmac } from "node:crypto";

export interface TokenClaims {
  /** The user id ("subject"). */
  sub: string;
  email: string;
}

/** Ready: the first part of the token, {"alg":"HS256","typ":"JWT"} in base64url. It is the same for every token. */
const HEADER = Buffer.from('{"alg":"HS256","typ":"JWT"}').toString("base64url");

// ============================================================================
// YOUR CODE: only inside this function.
// Buffer.from(text).toString("base64url")                          text -> base64url
// createHmac("sha256", secret).update(text).digest("base64url")    the HMAC-SHA256 of the text, in base64url
// ============================================================================
export function signToken(claims: TokenClaims, secret: string, expiresInSeconds: number, now: number): string {
  throw new Error("Not implemented: signToken");
}
