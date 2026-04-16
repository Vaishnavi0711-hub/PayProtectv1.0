const { Worker } = require("bullmq");
const connection = require("../config/redis");
const failedQueue = require("../queue/failedQueue");
const { payoutQueue } = require("../queue/queue");
const { exec } = require("child_process");
const path = require("path");

const worker = new Worker(
  "fraudQueue",
  async (job) => {
    if (global.io) global.io.emit("log", `[WORKER 2: Fraud] Vetting Claim ${job.data.claimId} via XGBoost (Worker: ${job.data.workerId || 'Raju'})`);
    
    return new Promise((resolve, reject) => {
      const scriptPath = path.join(__dirname, "..", "ml", "predict_fraud.py");
      const payload = {
        workerId: job.data.workerId,
        intensity: job.data.rainfall !== undefined ? job.data.rainfall : 65
      };
      
      const jsonPayload = JSON.stringify(payload).replace(/"/g, '\\"');
      
      exec(`python "${scriptPath}" "${jsonPayload}"`, async (error, stdout, stderr) => {
        if (error) {
           const errMsg = `🚨 XGBoost Execution Error: ${error.message}`;
           if (global.io) global.io.emit("log", `❌ [WORKER 2: Fraud] ${errMsg}`);
           return reject(new Error(errMsg));
        }

        try {
          const results = JSON.parse(stdout);
          const res = Array.isArray(results) ? results[0] : results;

          if (res.error) {
             return reject(new Error(`XGBoost Error: ${res.error}`));
          }

          if (res.is_fraud) {
             const fraudMsg = `Anomalous Claim Detected! XGBoost Fraud Prob: ${(res.fraud_probability*100).toFixed(1)}%`;
             if (global.io) global.io.emit("log", `[WORKER 2: Fraud] ❌ ${fraudMsg}. Payout Blocked.`);
             return reject(new Error(fraudMsg));
          }

          if (global.io) global.io.emit("log", `[WORKER 2: Fraud] ✅ Claim Vetted by AI (Prob: ${(res.fraud_probability*100).toFixed(1)}%). Offloading to Payout Engine.`);
          
          await payoutQueue.add("EXECUTE_PAYOUT", { ...job.data, amount: job.data.payoutAmount || 250 });
          resolve();

        } catch (parseError) {
          if (global.io) global.io.emit("log", `❌ [WORKER 2: Fraud] Failed to parse AI output.`);
          reject(parseError);
        }
      });
    });
  },
  { connection }
);

worker.on("failed", async (job, err) => {
  if (global.io) global.io.emit("log", `❌ [WORKER 2: Fraud] Rejected Claim ${job.data.claimId}: ${err.message}`);
  await failedQueue.add("FAILED_JOB", { jobName: job.name, error: err.message });
});

module.exports = worker;