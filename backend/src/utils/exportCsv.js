const { Parser } = require("json2csv");

function convertRecordsToCsv(records) {
  const fields = [
    "id",
    "location",
    "latitude",
    "longitude",
    "start_date",
    "end_date",
    "temperature",
    "wind_speed",
    "humidity",
    "weather_summary",
    "map_url",
    "notes",
    "created_at",
  ];

  const parser = new Parser({ fields });
  return parser.parse(records);
}

module.exports = {
  convertRecordsToCsv,
};