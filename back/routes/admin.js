const express = require("express");
const router = express.Router();

// GET Admin Dashboard Statistics
router.get("/dashboard", (req, res) => {
  // If global.adminStats exists, return it
  if (global.adminStats) {
      // Calculate Loss Ratio dynamically
      if (global.adminStats.totalPremiums > 0) {
        global.adminStats.currentLossRatio = ((global.adminStats.claimsPaid / global.adminStats.totalPremiums) * 100).toFixed(1);
      } else {
        global.adminStats.currentLossRatio = 0.0;
      }
      
      res.json(global.adminStats);
  } else {
      res.status(500).json({ error: "Admin Stats Context Not Initialized" });
  }
});

// POST Admin Force Toggle (For demonstration purposes)
router.post("/toggle-monitoring", (req, res) => {
  if (global.adminStats) {
      global.adminStats.monitoringEnabled = req.body.enabled;
      res.json({ success: true, status: global.adminStats.monitoringEnabled });
  } else {
      res.status(500).json({ success: false });
  }
});

module.exports = router;
