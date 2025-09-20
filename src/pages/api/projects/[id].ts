import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  try {
    const token = req.headers.authorization?.split(" ")[1] || req.cookies.token;
    if (!token) return res.status(401).json({ error: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number };
    if (!decoded.userId) return res.status(401).json({ error: "Invalid token" });

    if (req.method === "PUT") {
      const { name } = req.body;
      const updatedProject = await prisma.project.updateMany({
        where: { id: Number(id), userId: decoded.userId },
        data: { name },
      });
      return res.status(200).json({ updatedProject });
    }

    if (req.method === "DELETE") {
      await prisma.project.deleteMany({
        where: { id: Number(id), userId: decoded.userId },
      });
      return res.status(200).json({ message: "Project deleted" });
    }

    res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
}
