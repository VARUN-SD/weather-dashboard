
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import useWeather from "./hooks/useWeather";
import CurrentWeather from "./components/CurrentWeather";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";
import { useState, useEffect } from "react";
import LoadingSkeleton from "./components/LoadingSkeleton";
import Footer from "./components/Footer";

const App = () => {
  const [unit, setUnit] = useState("celsius");
  const { city, weather, loading, error, searchCity } = useWeather("Hyderabad");
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prevMode) => !prevMode);
  };

  return (
    <div className={darkMode ? "app dark-theme" : "app light-theme"}>
      <Header darkMode={darkMode} toggleTheme={toggleTheme} />

      <main className="container d-flex flex-column min-vh-100">
        <SearchBar onSearch={searchCity}  loading={loading} darkMode={darkMode} />

        <h5 className="text-center text-secondary mt-4">
          Weather in {city}
        </h5>
  
        {loading && <LoadingSkeleton/>}

        {error && (
          <div className="alert alert-danger text-center">
            {error}
          </div>
        )}

        {weather && !loading && !error && (
          <>
          <CurrentWeather weather={weather} unit={unit} setUnit={setUnit} />
          <HourlyForecast hourly={weather.hourly} unit={unit} />
          <WeeklyForecast daily={weather.daily} unit={unit} />
          </>
        )}
      </main>
      <Footer darkMode={darkMode} />
    </div>
  );
};

export default App;
