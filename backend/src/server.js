const express = require("express");
const cors = require("cors");
require("dotenv").config();

const weatherRoutes = require("./routes/weatherRoutes");
const recordRoutes = require("./routes/recordRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Karishma Weather Intelligence App Backend is running",
    builtBy: "Karishma Shaik",
  });
});

app.use("/api/weather", weatherRoutes);
app.use("/api", recordRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});