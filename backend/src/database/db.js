const Database = require("better-sqlite3");
const path = require("path");

const dbPath = path.join(__dirname, "../../weather.db");
const db = new Database(dbPath);

db.prepare(`
  CREATE TABLE IF NOT EXISTS weather_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    location TEXT NOT NULL,
    latitude REAL,
    longitude REAL,
    start_date TEXT,
    end_date TEXT,
    temperature REAL,
    wind_speed REAL,
    humidity REAL,
    weather_summary TEXT,
    map_url TEXT,
    notes TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`).run();

module.exports = db;