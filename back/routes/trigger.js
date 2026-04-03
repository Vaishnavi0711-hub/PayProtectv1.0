const express = require("express");
const router = express.Router();
const queue = require("../queue/queue");

router.post("/rain", async (req, res) => {
  const { city, intensity } = req.body;

  if (intensity > 50) {
    await queue.add(
      "RAIN_EVENT",
      { city, intensity },
      {
        attempts: 3, // 🔥 retry 3 times
        backoff: {
          type: "exponential",
          delay: 2000,
        },
      }
    );

    console.log("📤 Event pushed to queue");
  }

  res.json({ message: "Trigger fired" });
});

module.exports = router;