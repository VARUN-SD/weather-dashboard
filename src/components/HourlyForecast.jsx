
import { getWeatherDescription, formatTemperature } from "../utils/WeatherUtils";


const HourlyForecast = ({ hourly, unit = "celsius" }) => {
  
  if (!hourly?.time?.length) return null;

  // Displaying the first 24 hours from the API response
  const hourlyData = hourly.time.slice(0, 24);

  const formatTime = (dateTime) => {
    return new Date(dateTime).toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    });
  };

  return (
    <div className="container my-4">
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <h4 className="fw-bold mb-4">
            <i className="bi bi-clock-history text-primary me-2"></i>
            Hourly Forecast
          </h4>

          <div className="hourly-forecast d-flex gap-3 overflow-auto pb-3">
            {hourlyData.map((time, index) => {
              const [description, icon] = getWeatherDescription( hourly.weather_code[index]);

              return (
                <div className="hourly-item text-center p-3 rounded-3" key={time} >

                  <p className="text-secondary small mb-2"> {formatTime(time)} </p>

                  <span className="fs-2 mb-2" title={description}> {icon} </span>

                  <h5 className="fw-bold">
                    {formatTemperature( hourly.temperature_2m[index], unit )}
                  </h5>

                  <small className="text-primary">
                    <i className="bi bi-droplet me-1"></i>
                    {hourly.precipitation_probability[index] ?? 0}%
                  </small>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;
