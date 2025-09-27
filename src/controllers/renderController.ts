import { Request, Response } from "express";
import { renderQueue } from "../services/queue";
import { prisma } from "../prismaClient";

export async function enqueueRender(req: Request, res: Response) {
  const projectId = req.params.projectId;

  // create job record in DB as pending
  const jobRecord = await prisma.job.create({
    data: {
      projectId,
      status: "pending"
    }
  });

  // enqueue job in Redis/BullMQ
  const job = await renderQueue.add("render", { jobId: jobRecord.id, projectId });

  res.status(202).json({ jobId: jobRecord.id, queueJobId: job.id });
}
