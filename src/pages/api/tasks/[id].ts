import { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/lib/prisma";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  try {
    if (req.method === "PUT") {
      const { title, completed } = req.body;
      const updatedTask = await prisma.task.update({
        where: { id: Number(id) },
        data: { title, completed },
      });
      return res.status(200).json({ updatedTask });
    }

    if (req.method === "DELETE") {
      await prisma.task.delete({ where: { id: Number(id) } });
      return res.status(200).json({ message: "Task deleted" });
    }

    res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
}
