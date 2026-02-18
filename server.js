const express = require("express");
const app = express();
const port = 3005;
require("dotenv").config();
const cors = require("cors");
const connectDB = require("./config/db");

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

connectDB();

app.use(
  cors({
    origin: ["http://localhost:3000"],
    methods: ["GET", "POST", "OPTIONS", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
});

app.use("/log", require("./routes/logRoute"));
app.use("/api", require("./routes/apiKeyRoute"));

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
