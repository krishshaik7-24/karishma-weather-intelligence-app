const db = require("../database/db");
const { isValidDateRange } = require("../utils/validators");
const { convertRecordsToCsv } = require("../utils/exportCsv");

function createRecord(req, res) {
  try {
    const {
      location,
      latitude,
      longitude,
      start_date,
      end_date,
      temperature,
      wind_speed,
      humidity,
      weather_summary,
      map_url,
      notes,
    } = req.body;

    if (!location || location.trim() === "") {
      return res.status(400).json({
        error: "Location is required.",
      });
    }

    if (!isValidDateRange(start_date, end_date)) {
      return res.status(400).json({
        error: "Invalid date range. Start date cannot be after end date.",
      });
    }

    const statement = db.prepare(`
      INSERT INTO weather_records (
        location,
        latitude,
        longitude,
        start_date,
        end_date,
        temperature,
        wind_speed,
        humidity,
        weather_summary,
        map_url,
        notes
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = statement.run(
      location,
      latitude,
      longitude,
      start_date,
      end_date,
      temperature,
      wind_speed,
      humidity,
      weather_summary,
      map_url,
      notes || ""
    );

    const createdRecord = db
      .prepare("SELECT * FROM weather_records WHERE id = ?")
      .get(result.lastInsertRowid);

    res.status(201).json({
      message: "Weather record created successfully.",
      record: createdRecord,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to create weather record.",
      details: error.message,
    });
  }
}

function getAllRecords(req, res) {
  try {
    const records = db
      .prepare("SELECT * FROM weather_records ORDER BY created_at DESC")
      .all();

    res.json(records);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch weather records.",
      details: error.message,
    });
  }
}

function getRecordById(req, res) {
  try {
    const { id } = req.params;

    const record = db
      .prepare("SELECT * FROM weather_records WHERE id = ?")
      .get(id);

    if (!record) {
      return res.status(404).json({
        error: "Weather record not found.",
      });
    }

    res.json(record);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch weather record.",
      details: error.message,
    });
  }
}

function updateRecord(req, res) {
  try {
    const { id } = req.params;

    const existingRecord = db
      .prepare("SELECT * FROM weather_records WHERE id = ?")
      .get(id);

    if (!existingRecord) {
      return res.status(404).json({
        error: "Weather record not found.",
      });
    }

    const {
      location,
      start_date,
      end_date,
      weather_summary,
      notes,
    } = req.body;

    if (start_date && end_date && !isValidDateRange(start_date, end_date)) {
      return res.status(400).json({
        error: "Invalid date range. Start date cannot be after end date.",
      });
    }

    const updatedLocation = location || existingRecord.location;
    const updatedStartDate = start_date || existingRecord.start_date;
    const updatedEndDate = end_date || existingRecord.end_date;
    const updatedWeatherSummary = weather_summary || existingRecord.weather_summary;
    const updatedNotes = notes !== undefined ? notes : existingRecord.notes;

    db.prepare(`
      UPDATE weather_records
      SET location = ?,
          start_date = ?,
          end_date = ?,
          weather_summary = ?,
          notes = ?
      WHERE id = ?
    `).run(
      updatedLocation,
      updatedStartDate,
      updatedEndDate,
      updatedWeatherSummary,
      updatedNotes,
      id
    );

    const updatedRecord = db
      .prepare("SELECT * FROM weather_records WHERE id = ?")
      .get(id);

    res.json({
      message: "Weather record updated successfully.",
      record: updatedRecord,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to update weather record.",
      details: error.message,
    });
  }
}

function deleteRecord(req, res) {
  try {
    const { id } = req.params;

    const existingRecord = db
      .prepare("SELECT * FROM weather_records WHERE id = ?")
      .get(id);

    if (!existingRecord) {
      return res.status(404).json({
        error: "Weather record not found.",
      });
    }

    db.prepare("DELETE FROM weather_records WHERE id = ?").run(id);

    res.json({
      message: "Weather record deleted successfully.",
      deletedRecord: existingRecord,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to delete weather record.",
      details: error.message,
    });
  }
}

function exportJson(req, res) {
  try {
    const records = db
      .prepare("SELECT * FROM weather_records ORDER BY created_at DESC")
      .all();

    res.setHeader("Content-Type", "application/json");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=weather-records.json"
    );

    res.json(records);
  } catch (error) {
    res.status(500).json({
      error: "Failed to export JSON.",
      details: error.message,
    });
  }
}

function exportCsv(req, res) {
  try {
    const records = db
      .prepare("SELECT * FROM weather_records ORDER BY created_at DESC")
      .all();

    const csv = convertRecordsToCsv(records);

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=weather-records.csv"
    );

    res.send(csv);
  } catch (error) {
    res.status(500).json({
      error: "Failed to export CSV.",
      details: error.message,
    });
  }
}

module.exports = {
  createRecord,
  getAllRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
  exportJson,
  exportCsv,
};