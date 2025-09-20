import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const token = req.headers.authorization?.split(" ")[1] || req.cookies.token;
    if (!token) return res.status(401).json({ error: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number };
    if (!decoded.userId) return res.status(401).json({ error: "Invalid token" });

    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Project name is required" });

    const project = await prisma.project.create({
      data: {
        name,
        userId: decoded.userId,
      },
    });

    res.status(200).json({ project });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
}
