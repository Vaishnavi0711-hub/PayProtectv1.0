const { Worker } = require("bullmq");
const connection = require("../config/redis");
const failedQueue = require("../queue/failedQueue");

const worker = new Worker(
  "eventQueue",
  async (job) => {
    console.log("🔥 Processing:", job.name);

    // simulate failure
    if (Math.random() < 0.2) {
      throw new Error("Random failure");
    }
  },
  { connection }
);

// 🔥 DLQ HANDLER
worker.on("failed", async (job, err) => {
  console.log("❌ Job failed:", job.name);

  // move to DLQ
  await failedQueue.add("FAILED_JOB", {
    jobName: job.name,
    data: job.data,
    error: err.message,
  });
});