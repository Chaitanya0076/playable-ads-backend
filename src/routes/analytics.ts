import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { prisma } from "../prismaClient";

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  const { projectId, eventType } = req.body;
  if (!projectId || !eventType) return res.status(400).json({ message: "projectId & eventType required" });
  const ev = await prisma.analyticsEvent.create({
    data: { projectId, eventType }
  });
  res.status(201).json(ev);
});

export default router;
