
const GEO_API = "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API = "https://api.open-meteo.com/v1/forecast";

// Search city and retrieve coordinates
export const getCityCoordinates = async (city) => {
  const response = await fetch(`${GEO_API}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);

  if (!response.ok) {
    throw new Error("Unable to search for this city.");
  }

  const data = await response.json();
  //console.log("City Coordinates Data:", data);

  if (!data.results || data.results.length === 0) {
    throw new Error("City not found. Please try another city.");
  }

  return data.results[0];
};

// Fetch weather using latitude and longitude
export const getWeatherData = async (latitude, longitude) => {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
    hourly:
      "temperature_2m,relative_humidity_2m,precipitation_probability,weather_code",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset",
    timezone: "auto",
    forecast_days: "7",
    forecast_hours: "24",
  });

  const response = await fetch(`${WEATHER_API}?${params}`);

  if (!response.ok) {
    throw new Error("Unable to fetch weather information.");
  }

  return await response.json();
};


// Why two functions?
// 1. getCityCoordinates() converts a city name into geographical coordinates.
// 2. getWeatherData() uses those coordinates to retrieve weather information.
// The weather API needs latitude and longitude, not the city name.