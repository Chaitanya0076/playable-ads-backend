import { Queue, Worker, Job } from "bullmq";
import IORedis from "ioredis";

const redisUrl = process.env.REDIS_URL || "redis://127.0.0.1:6379";

const connection = new IORedis(redisUrl);

export const renderQueue = new Queue("renderQueue", { connection });
// Removed QueueScheduler as it is not exported by bullmq

// NOTE: a worker runs in separate process (we provide rendererWorker.ts)
