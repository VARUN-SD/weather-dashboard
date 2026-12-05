
import { useState, useEffect, useCallback } from "react";

import { getCityCoordinates, getWeatherData } from "../services/WeatherApi";

const useWeather = (initialCity = "Hyderabad") => {
  const [city, setCity] = useState(initialCity);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchWeather = useCallback(async (cityName) => {
    try {
      setLoading(true);
      setError("");

      const location = await getCityCoordinates(cityName);

      const weatherData = await getWeatherData(location.latitude,location.longitude);

      setCity(location.name);

      setWeather({location,...weatherData});
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const loadInitialWeather = async () => {
      try {
        const location = await getCityCoordinates(initialCity);

        const weatherData = await getWeatherData( location.latitude, location.longitude );

        setCity(location.name);
        setWeather({ location, ...weatherData });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadInitialWeather();
  }, [initialCity]);

  const searchCity = (cityName) => {
    if (cityName.trim()) {
      fetchWeather(cityName.trim());
    }
  };

  return { city, weather, loading, error, searchCity };
};

export default useWeather;
