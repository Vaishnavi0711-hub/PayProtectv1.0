const { Worker } = require("bullmq");
const connection = require("../config/redis");
const failedQueue = require("../queue/failedQueue");
const Stripe = require("stripe");

// Mock Stripe initialization for Hackathon API requirement
const stripe = Stripe("sk_test_mock_secret_key_for_gigshield_hackathon");

const worker = new Worker(
  "payoutQueue",
  async (job) => {
    if (global.io) global.io.emit("log", `[WORKER 3: Payout] Executing Smart Contract for ${job.data.claimId || job.data.workerId}`);
    
    // Dynamic Income Calculation
    // Ensure payouts are tied to actual income levels rather than a static amount
    const hourlyRate = job.data.earningsPerHour || 120; // Defaulting if missing
    const activeHours = job.data.activeShiftHours || 8;
    const coveragePercentage = 0.8; // 80% coverage
    
    const calculatedPayoutAmount = hourlyRate * activeHours * coveragePercentage;
    const finalPayout = job.data.amount ? job.data.amount : calculatedPayoutAmount; // Fallback to provided amount for backwards compat
    
    if (global.io) global.io.emit("log", `[WORKER 3: Payout] 🧮 Calculated Wage Protection: ₹${hourlyRate}/hr × ${activeHours}hrs × 80% = ₹${calculatedPayoutAmount}`);

    // Simulate external Payment Gateway / Stripe API processing
    await new Promise(r => setTimeout(r, 1500));

    try {
      // Fake Stripe Response Object for logging
      // In a real app we would use stripe.transfers.create({ amount, currency, destination })
      const mockStripeResponse = {
        id: `tr_${Math.random().toString(36).substr(2, 9)}`,
        object: "transfer",
        amount: finalPayout * 100, 
        currency: "inr",
        destination: `acct_${(job.data.workerId || 'UNKNOWN').slice(0, 8)}`,
        status: "paid"
      };

      if (global.io) global.io.emit("log", `🏦 Stripe API Success: Status [${mockStripeResponse.status.toUpperCase()}] - TxID: ${mockStripeResponse.id}`);
      if (global.io) global.io.emit("log", `[WORKER 3: Payout] 💰 SUCCESS! ₹${finalPayout} Disbursed via Stripe/UPI Bridge.`);

      // Hackathon Stats Integration
      if (global.adminStats) {
        global.adminStats.claimsPaid += finalPayout;
        global.adminStats.ledger.unshift({
          id: mockStripeResponse.id,
          worker: job.data.workerId || "UNKNOWN",
          amount: finalPayout,
          date: new Date().toISOString()
        });
        // Limit ledger size so it doesn't get huge
        if (global.adminStats.ledger.length > 20) global.adminStats.ledger.pop();
      }

    } catch (err) {
      throw new Error(`Stripe Gateway Error: ${err.message}`);
    }
  },
  { connection }
);

worker.on("failed", async (job, err) => {
  if (global.io) global.io.emit("log", `❌ [WORKER 3: Payout] Failure executing Transfer: ${err.message}`);
  await failedQueue.add("FAILED_JOB", { jobName: job.name, error: err.message });
});

module.exports = worker;