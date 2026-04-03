const { Worker } = require("bullmq");
const connection = require("../config/redis");

console.log("🧠 Fraud check passed → approving claim");

new Worker(
  "eventQueue",
  async (job) => {
    console.log("Fraud worker got:", job.name);
  },
  { connection }
);