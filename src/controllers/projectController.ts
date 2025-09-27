import { Request, Response } from "express";
import { prisma } from "../prismaClient";

export async function createProject(req: Request, res: Response) {
  const { title, description } = req.body;
  const ownerId = req.user?.id!;
  if (!title) return res.status(400).json({ message: "title required" });

  const project = await prisma.project.create({
    data: { title, description, ownerId }
  });

  res.status(201).json(project);
}
