import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { prisma } from "../prismaClient";

const router = express.Router();

router.get("/:jobId", authMiddleware, async (req, res) => {
  const jobId = req.params.jobId;
  const job = await prisma.job.findUnique({ where: { id: jobId } });
  if (!job) return res.status(404).json({ message: "job not found" });
  res.json(job);
});

export default router;
