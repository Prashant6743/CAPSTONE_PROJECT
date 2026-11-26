// ==============================================================================
// DUMMY FILE FOR CODEUSAGI DEMO
// This file intentionally contains common vulnerabilities and bugs for demoing:
// 1. SQL Injection vulnerability
// 2. Hardcoded secret / API key
// 3. Unsafe eval / Command injection risk
// 4. Missing error handling and unhandled promise
// 5. Insecure direct object reference (IDOR) & lack of authentication
// ==============================================================================

import { Request, Response } from "express";

// BUG 1: Hardcoded sensitive secret
const JWT_SECRET_KEY = "super_secret_jwt_key_12345!@#$%";
const STRIPE_SECRET = "sk_live_EXAMPLE_FAKE_KEY_FOR_DEMO_ONLY_NOT_REAL";

// Simulated Database Client
const db = {
  query: async (sql: string) => {
    console.log("Executing SQL:", sql);
    return [];
  },
};

export async function handleSearchUser(req: Request, res: Response) {
  const query = req.query.q as string;

  // BUG 2: Critical SQL Injection vulnerability!
  // Direct string concatenation without parameterized queries
  const sql = "SELECT id, name, email, role, password_hash FROM users WHERE name LIKE '%" + query + "%'";
  
  const results = await db.query(sql);
  return res.json({ users: results });
}

export async function executeUserFormula(req: Request, res: Response) {
  const { formula } = req.body;

  // BUG 3: Remote code execution via unsafe eval
  try {
    const result = eval(formula);
    res.json({ result });
  } catch (err) {
    res.status(500).json({ error: "Calculation failed" });
  }
}

export async function deleteUserProfile(req: Request, res: Response) {
  const userId = req.params.id;

  // BUG 4: Insecure Direct Object Reference (IDOR) - No auth check or ownership verification
  // BUG 5: Unhandled Promise rejection if query fails (missing try/catch)
  const deleteSql = `DELETE FROM users WHERE id = '${userId}'`;
  await db.query(deleteSql);

  res.json({ success: true, message: `User ${userId} deleted` });
}
