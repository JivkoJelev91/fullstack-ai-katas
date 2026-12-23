/**
 * BACKEND-008: JSON Web Tokens (HS256)
 * Specification: ./task8.md (in this folder)
 * Run the tests: npm run test:backend:8
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

export interface TokenClaims {
  /** The user id ("subject"). */
  sub: string;
  email: string;
}

export interface TokenPayload extends TokenClaims {
  /** Issued at, in seconds since 1970. */
  iat: number;
  /** Expires at, in seconds since 1970. */
  exp: number;
}

// ============================================================================
// HELPERS: node:crypto and Buffer, like a library you have not read. You use them, you don't write them:
//   Buffer.from(text).toString("base64url")            text -> base64url
//   Buffer.from(part, "base64url").toString()          base64url -> text
//   createHmac("sha256", secret).update(data).digest() HMAC-SHA256 as a Buffer
//   timingSafeEqual(bufferA, bufferB)                   compares equal-length Buffers safely
// ============================================================================

// ============================================================================
// YOUR CODE: only inside signToken and verifyToken.
// ============================================================================
export function signToken(
  claims: TokenClaims,
  secret: string,
  options: { expiresInSeconds: number; now?: number },
): string {
  throw new Error("Not implemented: signToken");
}

export function verifyToken(token: string, secret: string, now: number = Date.now()): TokenPayload | null {
  throw new Error("Not implemented: verifyToken");
}
