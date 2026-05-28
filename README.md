# 🌦️ Karishma Weather Intelligence App

A full-stack weather intelligence application built for the **AI Engineer Intern Technical Assessment**. This project completes both **Tech Assessment #1: Frontend Weather App** and **Tech Assessment #2: Backend Weather App** by combining a React frontend, Node.js/Express backend, SQLite database persistence, real-time weather API integration, CRUD operations, date-range record saving, Google Maps integration, validation, error handling, and JSON/CSV data export.

Built by **Karishma Shaik**

---

## 📌 Project Overview

The **Karishma Weather Intelligence App** is a full-stack web application that allows users to search for real-time weather information by entering a city, zip code, landmark, or location name. Users can also fetch weather data using their current browser location.

The application displays current weather conditions, a 5-day forecast, weather icons, Google Maps location links, and allows users to save weather records into a SQLite database with a selected date range and optional notes.

This project demonstrates practical full-stack development skills, including frontend UI design, backend API development, database persistence, external API integration, CRUD functionality, validation, error handling, and data export.

---

## ✅ Assessment Coverage

This project satisfies the requirements for both technical assessments.

## 🖥️ Tech Assessment #1: Frontend Weather App

The frontend assessment requirements are completed through a React-based weather application that includes:

- Location-based weather search
- Search by city, zip code, landmark, or location name
- Current browser location weather lookup
- Current weather display
- 5-day weather forecast
- Weather icons based on weather conditions
- Google Maps location link
- Error handling for invalid inputs and failed requests
- Clean and responsive user interface
- Web-first design using React and JavaScript

## 🛠️ Tech Assessment #2: Backend Weather App

The backend assessment requirements are completed through a Node.js and Express backend that includes:

- RESTful API design
- SQLite database persistence
- Create, read, update, and delete weather records
- Save weather records with location and date range
- Validate required fields and date ranges
- Integrate external weather APIs
- Generate Google Maps links for searched locations
- Export stored records as JSON
- Export stored records as CSV
- Backend error handling for API, validation, and database failures

---

## 🚀 Key Features

## 1. 🔍 Real-Time Weather Search

Users can search weather information by entering different types of location input, such as:

- City name
- Zip code
- Landmark
- Town name
- General location name

Example searches:

Dallas  
Irving  
New York  
London  
75062  
Eiffel Tower  

The backend uses the location input to retrieve latitude and longitude through the geocoding API, then fetches real-time weather and forecast data.

---

## 2. 📍 Current Location Weather

The app supports current location weather lookup using the browser’s Geolocation API.

The user can click the current location option, and the frontend captures latitude and longitude from the browser. These coordinates are sent to the backend, which returns current weather and forecast data for that location.

---

## 3. 🌡️ Current Weather Display

The current weather section displays important weather information in a clear format, including:

- Location name
- Temperature
- Feels-like temperature
- Humidity
- Wind speed
- Weather summary
- Weather icon
- Google Maps link

This gives users a quick and readable overview of the current weather conditions.

---

## 4. 📅 5-Day Weather Forecast

The app includes a 5-day forecast feature to make the frontend more useful and complete.

Each forecast card displays:

- Forecast date
- Weather summary
- Maximum temperature
- Minimum temperature
- Rain chance
- Weather icon

This feature helps users understand upcoming weather trends instead of only viewing current conditions.

---

## 5. 💾 Save Weather Records with Date Range

Users can save searched weather information by selecting:

- Start date
- End date
- Optional note

The saved record includes:

- Location
- Latitude
- Longitude
- Start date
- End date
- Temperature
- Wind speed
- Humidity
- Weather summary
- Google Maps URL
- Notes
- Created timestamp

This directly supports the backend assessment requirement for storing weather and location information with a date range.

---

## 6. 🔄 Full CRUD Functionality

The backend supports complete CRUD operations for saved weather records.

Create: Users can create and save a weather record after selecting a valid date range.

Read: Users can view all saved records from the SQLite database.

Update: Users can update saved weather record details such as weather summary and notes.

Delete: Users can delete saved records from the database.

This demonstrates a complete backend data management workflow.

---

## 7. 📤 JSON and CSV Export

The application supports exporting saved weather records in two formats:

- JSON
- CSV

This allows saved database information to be downloaded, reviewed, shared, or used for additional analysis.

---

## 8. 🗺️ Google Maps Integration

Each searched or saved location includes a Google Maps link generated using the latitude and longitude.

Example:

https://www.google.com/maps?q=32.7767,-96.7970

This allows users to quickly open the searched location on Google Maps.

---

## 9. 🧩 Validation and Error Handling

The application includes both frontend and backend validation.

Frontend validation handles:

- Empty location input
- Missing start date
- Missing end date
- Start date after end date
- Location permission denied
- Invalid search attempts

Backend validation handles:

- Missing required fields
- Invalid date ranges
- Invalid API requests
- Weather API failures
- Database operation errors

Instead of crashing, the app returns meaningful error messages so the user understands what went wrong.

---

## 🧰 Tech Stack

## Frontend

- React.js
- Vite
- JavaScript
- Axios
- CSS

## Backend

- Node.js
- Express.js
- SQLite
- REST APIs
- Axios

## External APIs and Integrations

- Open-Meteo Geocoding API
- Open-Meteo Weather Forecast API
- Google Maps location link integration

## Database

- SQLite

## Development Tools

- VS Code
- Git
- GitHub
- npm

---

## 🏗️ Project Architecture

karishma-weather-intelligence-app/

frontend/  
- src/  
  - App.jsx  
  - App.css  
  - main.jsx  
- package.json  
- vite.config.js  

backend/  
- src/  
  - server.js  
  - database/  
    - db.js  
  - routes/  
    - weatherRoutes.js  
    - recordRoutes.js  
  - controllers/  
    - weatherController.js  
    - recordController.js  
  - utils/  
    - validators.js  
- package.json  

README.md  
.gitignore  

---

## ⚙️ How the Application Works

## Step 1: User Searches Weather

The user enters a location in the frontend search box and clicks the Search button.

Example:

Dallas

## Step 2: Frontend Sends API Request

The React frontend sends the location to the backend using Axios.

Example API request:

GET /api/weather/search?location=Dallas

## Step 3: Backend Calls Weather APIs

The backend first calls the geocoding API to convert the location into latitude and longitude. Then it calls the weather forecast API to retrieve current weather and 5-day forecast data.

## Step 4: Backend Returns Structured Weather Data

The backend sends structured weather data back to the frontend.

## Step 5: Frontend Displays Weather

The frontend displays:

- Current weather
- 5-day forecast
- Weather icons
- Google Maps location link

## Step 6: User Saves Weather Record

The user selects a start date and end date, adds an optional note, and clicks the Save Weather Record button.

## Step 7: Backend Stores Record

The backend validates the date range and saves the weather record into the SQLite database.

## Step 8: User Manages Saved Records

The user can:

- View saved records
- Update saved records
- Delete saved records
- Export records as JSON
- Export records as CSV

---

## 🌐 API Endpoints

## Backend Health Check

GET /

Returns a simple message confirming that the backend is running.

Example response:

{
  "message": "Karishma Weather Intelligence App Backend is running",
  "builtBy": "Karishma Shaik"
}

---

## Weather API Routes

## Search Weather by Location

GET /api/weather/search?location=Dallas

This route accepts a location name, city, zip code, or landmark and returns current weather, forecast data, and a Google Maps link.

## Search Weather by Coordinates

GET /api/weather/coords?lat=32.7767&lon=-96.7970

This route accepts latitude and longitude and returns weather data for the user’s current location.

---

## Record API Routes

## Create Weather Record

POST /api/records

Creates a saved weather record in the SQLite database.

Example request body:

{
  "location": "Dallas, United States",
  "latitude": 32.7767,
  "longitude": -96.7970,
  "start_date": "2026-05-28",
  "end_date": "2026-06-01",
  "temperature": 21.3,
  "wind_speed": 5.4,
  "humidity": 91,
  "weather_summary": "Clear sky",
  "map_url": "https://www.google.com/maps?q=32.7767,-96.7970",
  "notes": "Saved from frontend weather search"
}

## Read All Weather Records

GET /api/records

Returns all saved weather records from the database.

## Read Single Weather Record

GET /api/records/:id

Returns one saved weather record by ID.

## Update Weather Record

PUT /api/records/:id

Updates an existing saved weather record.

## Delete Weather Record

DELETE /api/records/:id

Deletes a saved weather record from the database.

---

## Export API Routes

## Export Records as JSON

GET /api/export/json

Exports all saved records in JSON format.

## Export Records as CSV

GET /api/export/csv

Exports all saved records in CSV format.

---

## 🗄️ Database Design

The project uses a SQLite database table to store weather records.

## Weather Records Table

The database stores the following information:

- ID
- Location
- Latitude
- Longitude
- Start date
- End date
- Temperature
- Wind speed
- Humidity
- Weather summary
- Map URL
- Notes
- Created timestamp

This database structure supports persistence, CRUD operations, and export functionality.

---

## 🧪 Validation Logic

## Frontend Validation

The frontend validates user input before sending requests to the backend.

It checks for:

- Empty location search
- Missing start date
- Missing end date
- Invalid date range
- Denied browser location permission

## Backend Validation

The backend validates data before saving or updating records.

It checks for:

- Required fields
- Valid start date and end date
- Start date not being after end date
- Valid API request parameters
- Database operation failures

---

## ⚠️ Error Handling

The app handles errors gracefully and displays meaningful messages to the user.

Common error cases handled include:

- Empty search input
- Invalid city or location
- Weather API failure
- Browser geolocation not supported
- Location permission denied
- Missing start date or end date
- Invalid date range
- Database save error
- Database update error
- Database delete error

---

## 🖥️ How to Run the Project Locally

## Prerequisites

Make sure the following are installed on your system:

- Node.js
- npm
- Git
- VS Code

---

## 1. Clone the Repository

git clone https://github.com/krishshaik7-24/karishma-weather-intelligence-app.git

cd karishma-weather-intelligence-app

---

## 2. Run the Backend

Open a terminal and run:

cd backend

npm install

npm start

The backend will run on:

http://localhost:5000

To test the backend health check, open:

http://localhost:5000

Expected response:

{
  "message": "Karishma Weather Intelligence App Backend is running",
  "builtBy": "Karishma Shaik"
}

---

## 3. Run the Frontend

Open another terminal and run:

cd frontend

npm install

npm run dev

The frontend will run on:

http://localhost:5173

---

## 4. Test the Application

Open the browser and visit:

http://localhost:5173

Try searching for:

Dallas

Then test the following features:

- Search weather by location
- Use current browser location
- View current weather
- View 5-day forecast
- Select start date and end date
- Save weather record
- View saved records
- Update a saved record
- Delete a saved record
- Export records as JSON
- Export records as CSV

---

## 👤 Sample User Flow

1. User opens the application.
2. User searches for “Dallas”.
3. The app displays current weather and a 5-day forecast.
4. User selects a start date and end date.
5. User adds an optional note.
6. User saves the weather record.
7. The record is stored in SQLite.
8. User views the saved record.
9. User updates the weather summary or notes.
10. User exports all records as JSON or CSV.
11. User deletes records if needed.

---

## 🧠 Challenges Solved

## Location Search

The app needed to support different types of user input, including city names, zip codes, landmarks, and location names. I solved this by using a geocoding API to convert user input into latitude and longitude.

## API Integration

The backend manages external weather API calls instead of calling APIs directly from the frontend. This creates a cleaner full-stack structure and separates frontend display logic from backend data retrieval.

## Date Range Requirement

The backend assessment required users to enter a location and date range. I added start date and end date fields in the frontend and connected them to backend database record creation.

## Database Persistence

SQLite is used to store saved weather records so users can view previous searches even after the original weather search is completed.

## CRUD Operations

I implemented create, read, update, and delete functionality for saved records to satisfy the backend persistence requirement.

## Export Feature

I added JSON and CSV export routes so saved database information can be downloaded or reviewed outside the application.

---

## 💡 Why This Project Is Useful

This application is useful for users who want to quickly check weather information for a location and save important weather records for future reference.

It can be helpful for:

- Travel planning
- Weather comparison
- Local event planning
- Location-based decision making
- Saving weather snapshots for later review

The project also provides a strong technical foundation for future improvements such as authentication, advanced forecasting, charts, weather alerts, historical weather comparison, and AI-powered travel suggestions.

---

## 🔮 Future Improvements

Possible future enhancements include:

- User authentication
- Historical weather trend analysis
- Weather charts and visualizations
- AI-based travel recommendations
- Severe weather alerts
- Favorite locations
- Search history filtering
- PDF export
- Cloud database deployment
- Frontend deployment
- Backend deployment
- Advanced analytics dashboard

---

## 🎯 Interview Talking Points

This project demonstrates my ability to build a complete full-stack application from frontend to backend.

I implemented a React frontend for the user interface, a Node.js and Express backend for API handling, SQLite for database persistence, and external weather APIs to fetch real-time weather information.

For the frontend assessment, I built a responsive weather application that allows users to search by location, use their current location, view current weather, and see a 5-day forecast with clear weather details and icons.

For the backend assessment, I implemented RESTful APIs, database persistence, full CRUD operations, date-range validation, external API integration, Google Maps integration, and JSON/CSV data export.

I also added validation and error handling so users receive meaningful messages when something goes wrong.

This project shows that I can design, develop, test, and explain a complete full-stack application that solves a real user problem.


## 👩‍💻 Author

Karishma Shaik

Full-Stack Weather Intelligence App  
AI Engineer Intern Technical Assessment  
Tech Assessment #1 Frontend + Tech Assessment #2 Backend

---

## 🔗 GitHub Repository

https://github.com/krishshaik7-24/karishma-weather-intelligence-app

---

## ✅ Final Project Status

## Tech Assessment #1: Completed

The frontend weather app includes location search, current location weather, current weather display, 5-day forecast, weather icons, Google Maps integration, and error handling.

## Tech Assessment #2: Completed

The backend weather app includes REST APIs, SQLite database persistence, CRUD operations, date-range weather record saving, validation, Google Maps integration, and JSON/CSV export.

This project successfully demonstrates full-stack development skills using React, Node.js, Express, SQLite, REST APIs, and real-time weather data integration.