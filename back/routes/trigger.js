const express = require("express");
const router = express.Router();
const { publishEvent } = require("../services/eventBus");

router.post("/rain", async (req, res) => {
  const event = {
    type: "RAIN",
    city: req.body.city,
    intensity: req.body.intensity,
    timestamp: Date.now()
  };

  await publishEvent("TRIGGER_EVENT", event);

  res.json({ message: "Trigger fired", event });
});

module.exports = router;   // ✅ MUST BE HERE