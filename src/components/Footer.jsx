
const Footer = ({ darkMode }) => {
  return (
    <footer
      className={`mt-auto py-4 ${
        darkMode
          ? "bg-dark text-light border-top border-secondary"
          : "bg-white text-dark border-top"
      }`}
    >
      <div className="container text-center">
        <h5 className="fw-bold">
          <i className="bi bi-cloud-sun text-primary me-2"></i>
          WeatherNow
        </h5>

        <p className="small text-secondary mb-3">
          Your daily weather companion. Stay informed, wherever you go.
        </p>

        <div className="d-flex flex-wrap justify-content-center gap-3 small mb-3">
          <span>Built with React & Bootstrap</span>
          <span>Powered by Open-Meteo</span>
        </div>

        <hr />

        <p className="small text-secondary mb-0">
          © 2026 WeatherNow. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
