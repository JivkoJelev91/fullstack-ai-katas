/**
 * INT-009: Mock Interview: The Model Bill
 * Specification: ./task9.md (in this folder)
 * Run the tests: npm run test:interview:9
 *
 * Keep the exported names and signatures unchanged; the tests depend on them.
 */
export interface User {
  id: string;
  name: string;
  /** How many tokens this user gets for free. */
  freeTokens: number;
}

export interface Model {
  id: string;
  /** The price of one token. */
  price: number;
}

export interface ModelRequest {
  id: string;
  /** The id of a user in `users`. */
  userId: string;
  /** The id of a model in `models`. */
  modelId: string;
  tokens: number;
}

export interface UserBill {
  name: string;
  total: number;
}

// ============================================================================
// YOUR CODE: only inside this function.
// users, models: the two lists. requests: every call to a model, in order of time.
// ============================================================================

export function bill(users: User[], models: Model[], requests: ModelRequest[]): UserBill[] {
  throw new Error("Not implemented: bill");
}
