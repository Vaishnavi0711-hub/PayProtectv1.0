require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// DB
connectDB();

// ROUTES
app.use("/user", require("./routes/user"));
app.use("/policy", require("./routes/policy"));
app.use("/trigger", require("./routes/trigger"));

// START SERVICES (IMPORTANT)
require("./services/policyService");
require("./services/fraudService");
require("./services/payoutService");

app.get("/", (req, res) => {
  res.send("GigShield Backend Running 🚀");
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
console.log("USER:", require("./routes/user"));
console.log("POLICY:", require("./routes/policy"));
console.log("TRIGGER:", require("./routes/trigger"));