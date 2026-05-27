const axios = require("axios");
const { isValidCoordinates } = require("../utils/validators");

function getWeatherDescription(code) {
  const weatherCodes = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    80: "Rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    95: "Thunderstorm",
  };

  return weatherCodes[code] || "Weather condition unavailable";
}

async function getCoordinatesFromLocation(location) {
  const geoUrl = "https://geocoding-api.open-meteo.com/v1/search";

  const response = await axios.get(geoUrl, {
    params: {
      name: location,
      count: 1,
      language: "en",
      format: "json",
    },
  });

  if (!response.data.results || response.data.results.length === 0) {
    return null;
  }

  const place = response.data.results[0];

  return {
    name: place.name,
    country: place.country,
    latitude: place.latitude,
    longitude: place.longitude,
    timezone: place.timezone,
  };
}

async function getWeatherByCoordinates(req, res) {
  try {
    const { lat, lon } = req.query;

    if (!isValidCoordinates(lat, lon)) {
      return res.status(400).json({
        error: "Invalid coordinates. Latitude must be between -90 and 90, and longitude must be between -180 and 180.",
      });
    }

    const weatherUrl = "https://api.open-meteo.com/v1/forecast";

    const response = await axios.get(weatherUrl, {
      params: {
        latitude: lat,
        longitude: lon,
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
        daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
        forecast_days: 5,
        timezone: "auto",
      },
    });

    const current = response.data.current;
    const daily = response.data.daily;

    res.json({
      location: "Current Location",
      latitude: Number(lat),
      longitude: Number(lon),
      currentWeather: {
        temperature: current.temperature_2m,
        feelsLike: current.apparent_temperature,
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m,
        weatherCode: current.weather_code,
        weatherSummary: getWeatherDescription(current.weather_code),
        timestamp: current.time,
      },
      forecast: daily.time.map((date, index) => ({
        date,
        maxTemperature: daily.temperature_2m_max[index],
        minTemperature: daily.temperature_2m_min[index],
        precipitationProbability: daily.precipitation_probability_max[index],
        weatherCode: daily.weather_code[index],
        weatherSummary: getWeatherDescription(daily.weather_code[index]),
      })),
      mapUrl: `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch weather data using coordinates.",
      details: error.message,
    });
  }
}

async function getWeatherByLocation(req, res) {
  try {
    const { location } = req.query;

    if (!location || location.trim() === "") {
      return res.status(400).json({
        error: "Location is required. Please enter a city, zip code, landmark, or location name.",
      });
    }

    const place = await getCoordinatesFromLocation(location);

    if (!place) {
      return res.status(404).json({
        error: "Location not found. Please try another city, zip code, or landmark.",
      });
    }

    const weatherUrl = "https://api.open-meteo.com/v1/forecast";

    const response = await axios.get(weatherUrl, {
      params: {
        latitude: place.latitude,
        longitude: place.longitude,
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
        daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
        forecast_days: 5,
        timezone: "auto",
      },
    });

    const current = response.data.current;
    const daily = response.data.daily;

    res.json({
      location: `${place.name}, ${place.country}`,
      latitude: place.latitude,
      longitude: place.longitude,
      currentWeather: {
        temperature: current.temperature_2m,
        feelsLike: current.apparent_temperature,
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m,
        weatherCode: current.weather_code,
        weatherSummary: getWeatherDescription(current.weather_code),
        timestamp: current.time,
      },
      forecast: daily.time.map((date, index) => ({
        date,
        maxTemperature: daily.temperature_2m_max[index],
        minTemperature: daily.temperature_2m_min[index],
        precipitationProbability: daily.precipitation_probability_max[index],
        weatherCode: daily.weather_code[index],
        weatherSummary: getWeatherDescription(daily.weather_code[index]),
      })),
      mapUrl: `https://www.google.com/maps/search/?api=1&query=${place.latitude},${place.longitude}`,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch weather data.",
      details: error.message,
    });
  }
}

module.exports = {
  getWeatherByLocation,
  getWeatherByCoordinates,
};