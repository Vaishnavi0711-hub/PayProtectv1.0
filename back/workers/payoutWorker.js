const { Worker } = require("bullmq");
const connection = require("../config/redis");

console.log("💰 ₹2500 sent to worker via UPI");
new Worker(
  "eventQueue",
  async (job) => {
    console.log("Payout worker got:", job.name);
  },
  { connection }
);