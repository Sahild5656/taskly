// lib/auth.ts
import { NextApiRequest, NextApiResponse } from "next";
import { verifyJwt } from "./jwt";
import cookie from "cookie";

export function authMiddleware(handler: Function) {
  return async (req: NextApiRequest, res: NextApiResponse) => {
    const cookies = req.headers.cookie ? cookie.parse(req.headers.cookie) : {};
    const token = cookies.token;

    if (!token) return res.status(401).json({ error: "Unauthorized" });

    const decoded = verifyJwt(token);
    if (!decoded) return res.status(401).json({ error: "Unauthorized" });

    (req as any).userId = (decoded as any).userId;

    return handler(req, res);
  };
}
