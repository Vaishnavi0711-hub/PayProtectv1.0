// app.js
const express = require("express");
const app = express();

app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/policy", require("./routes/policyRoutes"));

module.exports = app;