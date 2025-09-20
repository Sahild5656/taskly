import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const token = req.headers.authorization?.split(" ")[1] || req.cookies.token;
    if (!token) return res.status(401).json({ error: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number };
    if (!decoded.userId) return res.status(401).json({ error: "Invalid token" });

    const projects = await prisma.project.findMany({
      where: { userId: decoded.userId },
      include: { tasks: true },
      orderBy: { createdAt: "desc" },
    });

    res.status(200).json({ projects });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
}
