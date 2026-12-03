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
  freeTokens: number;
}

export interface Model {
  id: string;
  price: number;
}

export interface ModelRequest {
  id: string;
  userId: string;
  modelId: string;
  tokens: number;
}

export interface UserBill {
  name: string;
  total: number;
}

export function bill(users: User[], models: Model[], requests: ModelRequest[]): UserBill[] {
  throw new Error("Not implemented: bill");
}
