
export const getWeatherDescription = (code) => {
  const weatherConditions = {
    0: ["Clear sky", "☀️"],
    1: ["Mainly clear", "🌤️"],
    2: ["Partly cloudy", "⛅"],
    3: ["Overcast", "☁️"],
    45: ["Fog", "🌫️"],
    48: ["Depositing rime fog", "🌫️"],
    51: ["Light drizzle", "🌦️"],
    53: ["Moderate drizzle", "🌦️"],
    55: ["Dense drizzle", "🌧️"],
    61: ["Slight rain", "🌧️"],
    63: ["Moderate rain", "🌧️"],
    65: ["Heavy rain", "🌧️"],
    71: ["Slight snowfall", "🌨️"],
    73: ["Moderate snowfall", "❄️"],
    75: ["Heavy snowfall", "❄️"],
    80: ["Rain showers", "🌦️"],
    81: ["Moderate rain showers", "🌧️"],
    82: ["Violent rain showers", "⛈️"],
    95: ["Thunderstorm", "⛈️"],
    96: ["Thunderstorm with hail", "⛈️"],
    99: ["Heavy thunderstorm with hail", "⛈️"],
  };

  return weatherConditions[code] || ["Unknown", "🌡️"];
};

export const formatTemperature = (temperature, unit) => {
  if (unit === "fahrenheit") {
    return `${Math.round((temperature * 9) / 5 + 32)}°F`;
  }

  return `${Math.round(temperature)}°C`;
};

//This utility is reused in current weather, hourly forecast and weekly forecast components.