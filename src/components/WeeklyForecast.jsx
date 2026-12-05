import { getWeatherDescription, formatTemperature } from "../utils/WeatherUtils";

const WeeklyForecast = ({ daily, unit = "celsius" }) => {

    if (!daily?.time) return null;
  //Displaying the first 7 days from the API response
  const weeklyData = daily.time.slice(0, 7);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  return(
    <div className="container my-4">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-4">
                <i className="bi bi-clock-history text-primary me-2"></i>
                Weekly Forecast
              </h4>
    
              <div className="hourly-forecast d-flex gap-3 overflow-auto pb-3">
                {weeklyData.map((day, index) => {
                  const [description, icon] = getWeatherDescription( daily.weather_code[index]);
    
                  return (
                    <div className="hourly-item text-center p-3 rounded-3" key={day} >
                      <p className="text-secondary small mb-2"> {formatDate(day)} </p>
                      <div className="fs-2 mb-2" title={description}> {icon} </div>
    
                        <h5 className="fw-bold">
                            {formatTemperature( daily.temperature_2m_max[index], unit )} / {formatTemperature( daily.temperature_2m_min[index], unit )}
                        </h5>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
  )
};

export default WeeklyForecast;