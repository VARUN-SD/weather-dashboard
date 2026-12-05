const Header = ({ darkMode, toggleTheme }) => {
  return (
    <nav
      className={`navbar py-3 shadow-sm ${
        darkMode ? "bg-dark navbar-dark" : "bg-white navbar-light"
      }`}
    >
      <div className="container">
        <a className="navbar-brand fw-bold fs-4" href="/">
          <i className="bi bi-cloud-sun text-primary me-2"></i>
          WeatherNow
        </a>

        <div className="d-flex align-items-center gap-3 navbar-brand">
          <span className="small d-none d-sm-block">
            Your daily weather companion
          </span>

          <button
            className={`btn ${
              darkMode ? "btn-outline-light" : "btn-outline-dark"
            }`}
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
          >
            <i className={`bi ${darkMode ? "bi-sun-fill" : "bi-moon-fill"}`}></i>
            <span className="ms-2">
              {darkMode ? "Light Mode" : "Dark Mode"}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;