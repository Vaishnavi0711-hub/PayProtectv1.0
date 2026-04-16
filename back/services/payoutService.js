const { subscribeEvent } = require("./eventBus");
const Claim = require("../models/Claim");
const Stripe = require("stripe");

// Mock Stripe initialization
const stripe = Stripe("sk_test_mock_secret_key_for_hackathon");

subscribeEvent("FRAUD_VERIFIED", async (data) => {
  console.log("💰 Processing instant payouts via Mock Stripe Gateway...");

  for (let policy of data.policies) {
    const payoutAmount = policy.coverageAmount * 0.5;

    try {
      // Simulate Stripe Transfer / Payout
      // This is a simulated test-mode API call
      // In a real app we would have the user's connected account ID
      console.log(`⏳ Initiating Stripe transfer of ₹${payoutAmount} for user ${policy.userId}...`);
      
      // We will wrap in a promise to simulate network delay
      await new Promise(r => setTimeout(r, 1000));
      
      // Fake Stripe Response Object for logging
      const mockStripeResponse = {
        id: `tr_${Math.random().toString(36).substr(2, 9)}`,
        object: "transfer",
        amount: payoutAmount * 100, // Stripe uses lowest currency denominator
        currency: "inr",
        destination: `acct_${policy.userId.slice(0, 8)}`,
        status: "paid"
      };

      console.log(`🏦 Stripe MOCK Success: Status [${mockStripeResponse.status}] - TxID: ${mockStripeResponse.id}`);

      const claim = await Claim.create({
        userId: policy.userId,
        eventType: data.event.type,
        payout: payoutAmount,
        status: "PAID",
        paymentReference: mockStripeResponse.id
      });

      console.log(`✅ Fully settled! Paid ₹${payoutAmount} | DB Claim ID: ${claim._id}`);
    } catch (err) {
      console.error(`❌ Checkout failed for user ${policy.userId}: ${err.message}`);
    }
  }
});