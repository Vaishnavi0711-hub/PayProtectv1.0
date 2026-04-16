const { subscribeEvent, publishEvent } = require("./eventBus");
const { exec } = require("child_process");
const path = require("path");

subscribeEvent("ELIGIBLE_USERS", async (data) => {
  console.log("🛡️ Advanced Fraud check running (ML Model)...");

  // Prepare data for ML model
  const payload = data.policies.map(policy => ({
    userId: policy.userId,
    intensity: data.event.intensity || 50,
  }));

  const scriptPath = path.join(__dirname, "..", "ml", "predict_fraud.py");
  
  // Notice Windows might have issues with single quotes in exec, so we escape JSON
  const jsonPayload = JSON.stringify(payload).replace(/"/g, '\\"');
  
  exec(`python "${scriptPath}" "${jsonPayload}"`, async (error, stdout, stderr) => {
    if (error) {
      console.error(`🚨 ML Model Error: ${error.message}`);
      return;
    }
    
    try {
      const results = JSON.parse(stdout);
      
      const verified = [];
      results.forEach((res, index) => {
        if (!res.is_fraud) {
          verified.push(data.policies[index]);
          console.log(`✅ Policy ${res.userId} verified. (Fraud Prob: ${res.fraud_probability})`);
        } else {
          console.log(`❌ FRAUD DETECTED for ${res.userId}! (Prob: ${res.fraud_probability}). Payout Blocked.`);
        }
      });

      if (verified.length > 0) {
        await publishEvent("FRAUD_VERIFIED", {
          event: data.event,
          policies: verified
        });
      } else {
        console.log("⚠️ No policies passed the fraud check.");
      }
    } catch (parseError) {
      console.error("Failed to parse ML output:", stdout);
      console.error("Stderr:", stderr);
    }
  });
});