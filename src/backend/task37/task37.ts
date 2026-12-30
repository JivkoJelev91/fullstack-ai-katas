/**
 * BACKEND-037: Check a JSON Web Token
 * Specification: ./task37.md (in this folder)
 * Run the tests: npm run test:backend:37
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

export interface TokenPayload {
  /** The user id ("subject"). */
  sub: string;
  email: string;
  /** Issued at, in seconds. */
  iat: number;
  /** Expires at, in seconds. */
  exp: number;
}

// ============================================================================
// HELPERS: ready, don't change them. You don't write code here.
// Your code goes only in verifyToken, at the bottom of the file.
// ============================================================================

/** The signature that the server makes for this token text and secret (like in BACKEND-008), as a Buffer. */
function rightSignature(token: string, secret: string): Buffer {
  return createHmac("sha256", secret).update(token.slice(0, token.lastIndexOf("."))).digest();
}

/** Takes a token apart: its payload and the signature that came with it. Gives null when the text is not an HS256 token. */
function readToken(token: string): { payload: TokenPayload; signature: Buffer } | null {
  const [header, payload, signature, ...more] = token.split(".");
  if (!header || !payload || !signature || more.length) return null;
  try {
    if (JSON.parse(Buffer.from(header, "base64url").toString()).alg !== "HS256") return null;
    return { payload: JSON.parse(Buffer.from(payload, "base64url").toString()), signature: Buffer.from(signature, "base64url") };
  } catch {
    return null;
  }
}

// ============================================================================
// YOUR CODE: only inside this function.
// readToken(token)                gives { payload, signature } or null
// rightSignature(token, secret)   gives the signature the token must have
// timingSafeEqual(a, b)           true when two signatures are the same; throws when their .length is different
// ============================================================================
export function verifyToken(token: string, secret: string, now: number): TokenPayload | null {
  throw new Error("Not implemented: verifyToken");
}
