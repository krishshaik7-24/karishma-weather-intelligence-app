const express = require("express");
const {
  getWeatherByLocation,
  getWeatherByCoordinates,
} = require("../controllers/weatherController");

const router = express.Router();

router.get("/test", (req, res) => {
  res.json({
    message: "Weather route is working",
  });
});

router.get("/search", getWeatherByLocation);
router.get("/coords", getWeatherByCoordinates);

module.exports = router;