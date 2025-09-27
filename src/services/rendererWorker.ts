import { Worker } from "bullmq";
import IORedis from "ioredis";
import fs from "fs";
import { prisma } from "../prismaClient";
import { outputFilePath } from "../utils/fileUtils";

const redisUrl = process.env.REDIS_URL || "redis://127.0.0.1:6379";
const connection = new IORedis(redisUrl);

const outputsDir = process.env.OUTPUT_DIR || "./outputs";

function fakeRender(outPath: string) {
  fs.writeFileSync(outPath, `Rendered at ${new Date().toISOString()}`);
}

const worker = new Worker(
  "renderQueue",
  async job => {
    const { jobId, projectId } = job.data as { jobId: string; projectId: string };

    // mark job as processing
    await prisma.job.update({
      where: { id: jobId },
      data: { status: "processing" }
    });

    try {
      // you can fetch project/assets if you need them
      const assets = await prisma.asset.findMany({ where: { projectId } });
      console.log(`Rendering project ${projectId} with ${assets.length} assets`);

      const filename = `render_${jobId}.txt`; // replace with .mp4 etc in real renderer
      const outPath = outputFilePath(outputsDir, filename);

      // simulate heavy work
      await new Promise(r => setTimeout(r, 2000));
      fakeRender(outPath);

      // update DB with success
      await prisma.job.update({
        where: { id: jobId },
        data: { status: "done", resultPath: outPath }
      });

      return { resultPath: outPath };
    } catch (err: any) {
      // update DB with failure
      await prisma.job.update({
        where: { id: jobId },
        data: { status: "failed", error: String(err?.message ?? err) }
      });
      throw err;
    }
  },
  { connection }
);

worker.on("completed", job => {
  console.log(`✅ Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`❌ Job ${job?.id} failed:`, err);
});
