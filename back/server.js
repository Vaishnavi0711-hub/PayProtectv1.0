require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// DB 
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch(err => console.log(err));

// ROUTE CHECK
app.get("/", (req, res) => {
  res.send("Backend Running ");
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});