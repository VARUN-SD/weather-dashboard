
import WeatherCard from "./WeatherCard";

const WeatherDetails = ({ current }) => {
  if (!current) return null;

  const details = [
    {
      title: "Humidity",
      value: `${current.relative_humidity_2m}%`,
      icon: "bi-droplet-half",
      description: "Relative humidity",
    },
    {
      title: "Wind Speed",
      value: `${current.wind_speed_10m} km/h`,
      icon: "bi-wind",
      description: "Current wind speed",
    },
    {
      title: "Precipitation",
      value: `${current.precipitation} mm`,
      icon: "bi-cloud-rain",
      description: "Current precipitation",
    },
  ];

  return (
    <div className="container my-4">
      <h4 className="fw-bold mb-3">Weather Details</h4>

      <div className="row g-3">
        {details.map((detail) => (
          <WeatherCard key={detail.title} {...detail} />
        ))}
      </div>
    </div>
  );
};

export default WeatherDetails;
