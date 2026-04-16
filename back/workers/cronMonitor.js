const cron = require("node-cron");
const axios = require("axios");
const { eventQueue } = require("../queue/queue");

console.log("🌦️ Automated Weather Trigger Monitor initialized.");

// Run every 10 minutes (* / 10 * * * *) but for hackathon demo we run every 2 minutes
cron.schedule("*/2 * * * *", async () => {
    try {
        if (global.io) global.io.emit("log", "[CRON] Fetching real-time weather telemetry from Open-Meteo API (Chennai).");
        
        // Coordinates for Chennai
        const response = await axios.get("https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=80.2707&current=precipitation,wind_speed_10m");
        const data = response.data;
        
        const currentRain = data.current.precipitation || 0;
        const currentWind = data.current.wind_speed_10m || 0;

        if (global.io) global.io.emit("log", `[CRON] Telemetry: Rain ${currentRain}mm, Wind ${currentWind}km/h`);

        // If rain exceeds 5mm or wind exceeds 40km/h, trigger an event automatically
        if (currentRain > 5 || currentWind > 40) {
            if (global.io) global.io.emit("log", `🚨 [CRON] Threshold breached! Auto-Triggering event pipeline...`);
            
            await eventQueue.add("AUTO_WEATHER_TRIGGER", {
                city: "Chennai Metro",
                rainfall: currentRain,
                wind: currentWind,
                riskProbability: 85,
                workerId: "WKR-AUTO-CRON-01",
                earningsPerHour: 200, // Dynamic attributes passed in automatically
                activeShiftHours: 8
            });
        }
    } catch (error) {
        console.error("Cron Monitor Weather Fetch Failed:", error.message);
    }
});
