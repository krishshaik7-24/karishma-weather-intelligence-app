function isValidDateRange(startDate, endDate) {
  if (!startDate || !endDate) {
    return true;
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return false;
  }

  return start <= end;
}

function isValidCoordinates(lat, lon) {
  const latitude = Number(lat);
  const longitude = Number(lon);

  return (
    !Number.isNaN(latitude) &&
    !Number.isNaN(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
}

module.exports = {
  isValidDateRange,
  isValidCoordinates,
};