# Karishma Weather Intelligence App

A full-stack weather application built for the AI Engineer Intern Technical Assessment.

This project completes both:

- Tech Assessment #1: Frontend Weather App
- Tech Assessment #2: Backend Weather App

Built by Karishma Shaik.

---

## Project Overview

Karishma Weather Intelligence App allows users to search for real-time weather information by entering a city, zip code, landmark, or location name. Users can also fetch weather based on their current location.

The app displays current weather, a 5-day forecast, Google Maps location link, saved weather records, and export functionality. It uses a React frontend, Node.js/Express backend, SQLite database, and Open-Meteo weather APIs.

---

## About PM Accelerator

Product Manager Accelerator supports professionals through every stage of their product management careers by helping them build practical skills, strengthen product thinking, and prepare for product roles.

---

## Features

### Frontend Features

- Search weather by city, zip code, landmark, or location name
- Use current browser location
- Display current weather
- Display 5-day forecast
- Weather icons/emojis
- Error handling for invalid locations
- Responsive design for desktop, tablet, and mobile
- Saved weather records section
- Export buttons for JSON and CSV
- PM Accelerator information section

### Backend Features

- Node.js and Express.js REST API
- Open-Meteo Geocoding API integration
- Open-Meteo Weather API integration
- SQLite database persistence
- CRUD operations for weather records
- JSON export
- CSV export
- Google Maps location link
- Input validation and error handling

---

## Tech Stack

### Frontend

- React.js
- Vite
- Axios
- CSS

### Backend

- Node.js
- Express.js
- SQLite
- better-sqlite3
- Axios
- json2csv
- dotenv

### APIs

- Open-Meteo Geocoding API
- Open-Meteo Forecast API
- Google Maps link integration

---

## API Endpoints

### Weather Routes

GET /api/weather/search?location=Dallas  
GET /api/weather/coords?lat=32.7767&lon=-96.7970  

### Record Routes

POST /api/records  
GET /api/records  
GET /api/records/:id  
PUT /api/records/:id  
DELETE /api/records/:id  

### Export Routes

GET /api/export/json  
GET /api/export/csv  

GET /api/weather/search?location=Dallas  
GET /api/weather/coords?lat=32.7767&lon=-96.7970  

### Record Routes

POST /api/records  
GET /api/records  
GET /api/records/:id  
PUT /api/records/:id  
DELETE /api/records/:id  

### Export Routes

GET /api/export/json  
GET /api/export/csv  

```text
GET /api/weather/search?location=Dallas
GET /api/weather/coords?lat=32.7767&lon=-96.7970