import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_BASE_URL = "http://localhost:5000/api";

function App() {
  const [location, setLocation] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [savedRecords, setSavedRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recordLoading, setRecordLoading] = useState(false);
  const [error, setError] = useState("");
  const [notes, setNotes] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const fetchSavedRecords = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/records`);
      setSavedRecords(response.data);
    } catch (err) {
      console.error("Failed to fetch saved records:", err);
    }
  };

  useEffect(() => {
    fetchSavedRecords();
  }, []);

  const searchWeather = async () => {
    if (!location.trim()) {
      setError("Please enter a city, zip code, landmark, or location name.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeatherData(null);

      const response = await axios.get(`${API_BASE_URL}/weather/search`, {
        params: { location },
      });

      setWeatherData(response.data);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Unable to fetch weather data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      return;
    }

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const response = await axios.get(`${API_BASE_URL}/weather/coords`, {
            params: {
              lat: latitude,
              lon: longitude,
            },
          });

          setWeatherData(response.data);
        } catch (err) {
          setError(
            err.response?.data?.error ||
              "Unable to fetch weather for your current location."
          );
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location permission denied. Please enter location manually.");
        setLoading(false);
      }
    );
  };

  const saveWeatherRecord = async () => {
    if (!weatherData) {
      setError("Search weather first before saving a record.");
      return;
    }

    if (!startDate || !endDate) {
      setError("Please select both start date and end date before saving.");
      return;
    }

    if (new Date(startDate) > new Date(endDate)) {
      setError("Start date cannot be after end date.");
      return;
    }

    try {
      setRecordLoading(true);
      setError("");

      const current = weatherData.currentWeather;

      await axios.post(`${API_BASE_URL}/records`, {
        location: weatherData.location,
        latitude: weatherData.latitude,
        longitude: weatherData.longitude,
        start_date: startDate,
        end_date: endDate,
        temperature: current.temperature,
        wind_speed: current.windSpeed,
        humidity: current.humidity,
        weather_summary: current.weatherSummary,
        map_url: weatherData.mapUrl,
        notes: notes || "Saved from frontend weather search",
      });

      setNotes("");
      setStartDate("");
      setEndDate("");
      fetchSavedRecords();
    } catch (err) {
      setError(err.response?.data?.error || "Unable to save weather record.");
    } finally {
      setRecordLoading(false);
    }
  };

  const updateRecord = async (record) => {
    const newSummary = prompt(
      "Enter updated weather summary:",
      record.weather_summary
    );

    if (newSummary === null) {
      return;
    }

    const newNote = prompt("Enter updated note:", record.notes || "");

    if (newNote === null) {
      return;
    }

    try {
      await axios.put(`${API_BASE_URL}/records/${record.id}`, {
        weather_summary: newSummary,
        notes: newNote,
      });

      fetchSavedRecords();
    } catch (err) {
      setError(err.response?.data?.error || "Unable to update weather record.");
    }
  };

  const deleteRecord = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this weather record?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(`${API_BASE_URL}/records/${id}`);
      fetchSavedRecords();
    } catch (err) {
      setError(err.response?.data?.error || "Unable to delete weather record.");
    }
  };

  const getWeatherIcon = (summary) => {
    const text = summary?.toLowerCase() || "";

    if (text.includes("rain") || text.includes("drizzle")) return "🌧️";
    if (text.includes("snow")) return "❄️";
    if (text.includes("cloud") || text.includes("overcast")) return "☁️";
    if (text.includes("clear")) return "☀️";
    if (text.includes("fog")) return "🌫️";
    if (text.includes("thunder")) return "⛈️";

    return "🌤️";
  };

  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">AI Engineer Intern Technical Assessment</p>
        <h1>Karishma Weather Intelligence App</h1>
        <p className="subtitle">
          A full-stack weather app using React, Node.js, Express, SQLite, and
          real-time weather APIs.
        </p>
        <p className="built-by">Built by Karishma Shaik</p>
      </header>

      <main className="container">
        <section className="search-card">
          <h2>Search Weather</h2>
          <p>
            Enter a city, zip code, landmark, or location name. You can also use
            your current location.
          </p>

          <div className="search-row">
            <input
              type="text"
              placeholder="Example: Dallas, New York, Irving, London"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  searchWeather();
                }
              }}
            />
            <button onClick={searchWeather}>Search</button>
            <button className="secondary-btn" onClick={useCurrentLocation}>
              Use My Current Location
            </button>
          </div>

          {loading && <p className="loading">Fetching real weather data...</p>}
          {error && <p className="error">{error}</p>}
        </section>

        {weatherData && (
          <section className="weather-section">
            <div className="current-weather-card">
              <div>
                <p className="weather-icon">
                  {getWeatherIcon(weatherData.currentWeather.weatherSummary)}
                </p>
                <h2>{weatherData.location}</h2>
                <p>{weatherData.currentWeather.weatherSummary}</p>
              </div>

              <div className="weather-grid">
                <div>
                  <span>Temperature</span>
                  <strong>{weatherData.currentWeather.temperature}°C</strong>
                </div>
                <div>
                  <span>Feels Like</span>
                  <strong>{weatherData.currentWeather.feelsLike}°C</strong>
                </div>
                <div>
                  <span>Humidity</span>
                  <strong>{weatherData.currentWeather.humidity}%</strong>
                </div>
                <div>
                  <span>Wind Speed</span>
                  <strong>{weatherData.currentWeather.windSpeed} km/h</strong>
                </div>
              </div>

              <a href={weatherData.mapUrl} target="_blank" rel="noreferrer">
                View Location on Google Maps
              </a>

              <div className="save-box">
                <h3>Save Weather Record with Date Range</h3>

                <label>Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                />

                <label>End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(event) => setEndDate(event.target.value)}
                />

                <input
                  type="text"
                  placeholder="Optional note before saving"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />

                <button onClick={saveWeatherRecord} disabled={recordLoading}>
                  {recordLoading ? "Saving..." : "Save Weather Record"}
                </button>
              </div>
            </div>

            <div className="forecast-section">
              <h2>5-Day Forecast</h2>
              <div className="forecast-grid">
                {weatherData.forecast.map((day) => (
                  <div className="forecast-card" key={day.date}>
                    <p className="forecast-icon">
                      {getWeatherIcon(day.weatherSummary)}
                    </p>
                    <h3>{day.date}</h3>
                    <p>{day.weatherSummary}</p>
                    <p>
                      <strong>High:</strong> {day.maxTemperature}°C
                    </p>
                    <p>
                      <strong>Low:</strong> {day.minTemperature}°C
                    </p>
                    <p>
                      <strong>Rain chance:</strong>{" "}
                      {day.precipitationProbability ?? 0}%
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="records-section">
          <div className="section-header">
            <div>
              <h2>Saved Weather Records</h2>
              <p>These records are stored in the SQLite database.</p>
            </div>

            <div className="export-buttons">
              <a href={`${API_BASE_URL}/export/json`} target="_blank">
                Export JSON
              </a>
              <a href={`${API_BASE_URL}/export/csv`} target="_blank">
                Export CSV
              </a>
            </div>
          </div>

          {savedRecords.length === 0 ? (
            <p className="empty-state">No saved records yet.</p>
          ) : (
            <div className="records-grid">
              {savedRecords.map((record) => (
                <div className="record-card" key={record.id}>
                  <h3>{record.location}</h3>
                  <p>
                    <strong>Temperature:</strong> {record.temperature}°C
                  </p>
                  <p>
                    <strong>Humidity:</strong> {record.humidity}%
                  </p>
                  <p>
                    <strong>Wind:</strong> {record.wind_speed} km/h
                  </p>
                  <p>
                    <strong>Summary:</strong> {record.weather_summary}
                  </p>
                  <p>
                    <strong>Date Range:</strong> {record.start_date} to{" "}
                    {record.end_date}
                  </p>
                  <p>
                    <strong>Notes:</strong> {record.notes || "No notes"}
                  </p>

                  <a href={record.map_url} target="_blank" rel="noreferrer">
                    Google Maps
                  </a>

                  <div className="record-actions">
                    <button onClick={() => updateRecord(record)}>Update</button>
                    <button
                      className="danger-btn"
                      onClick={() => deleteRecord(record.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="about-section">
          <h2>About PM Accelerator</h2>
          <p>
            Product Manager Accelerator supports professionals through every
            stage of their product management careers by helping them build
            practical skills, strengthen product thinking, and prepare for
            product roles.
          </p>
        </section>
      </main>

      <footer>
        <p>
          Completed by Karishma Shaik | Tech Assessment #1 Frontend + Tech
          Assessment #2 Backend
        </p>
      </footer>
    </div>
  );
}

export default App;