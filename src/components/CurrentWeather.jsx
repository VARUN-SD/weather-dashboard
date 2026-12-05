
import { getWeatherDescription, formatTemperature } from "../utils/WeatherUtils";
import WeatherDetails from "./WeatherDetails";

const CurrentWeather = ({ weather, unit,setUnit }) => {

  if (!weather?.current) return null;

  const current = weather.current;
  const location = weather.location;

  const [description, icon] = getWeatherDescription( current.weather_code );

  return (
    <div className="container my-4">
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4 p-md-5">

          {/* Location */}
          <div className="text-center mb-4">
            <h3 className="fw-bold mb-1">
              <i className="bi bi-geo-alt-fill text-primary me-2"></i>
              {location.name}, {location.country}
            </h3>

            <p className="text-secondary mb-0"> Current Weather </p>
          </div>

          {/* Temperature */}
          <div className="text-center mb-4">
            <span className="weather-icon display-1"> {icon} </span>

            <h1 className="display-2 fw-bold mb-0">
              {formatTemperature(current.temperature_2m, unit)} </h1>

            <h5 className="text-secondary mt-2"> {description} </h5>

            <p className="text-secondary">
              Feels like{" "}
              {formatTemperature(current.apparent_temperature, unit)}
            </p>
            
            <button className="btn btn-outline-primary"
                  onClick={() => setUnit(unit === "celsius" ? "fahrenheit" : "celsius")}
                > Switch to {unit === "celsius" ? "Fahrenheit" : "Celsius"}
            </button>
          </div>

          <hr />

          {/* Weather Details */}
          <WeatherDetails current={current} />

        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
