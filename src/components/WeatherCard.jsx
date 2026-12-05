
const WeatherCard = ({ title, value, icon, description }) => {
  return (
    <div className="col-6 col-md-4">
      <div className="card border-0 shadow-sm rounded-4 h-100">
        <div className="weather-detail text-center p-3">
          <i className={`weather-icon bi ${icon} fs-2 text-primary`}></i>

          <h6 className="text-secondary mt-2">{title}</h6>

          <h4 className="fw-bold">{value}</h4>

          {description && (
            <small className="text-secondary">{description}</small>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
