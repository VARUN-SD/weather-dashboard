
import { useState } from "react";

const SearchBar = ({ onSearch, loading, darkMode }) => {
  const [searchText, setSearchText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!searchText.trim() || loading) return;

    onSearch(searchText.trim());
    setSearchText("");
  };

  return (
    <div className="container my-4">
      <form onSubmit={handleSubmit}>
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">

            <div className="input-group input-group-lg shadow-sm">

              <span className={darkMode ? "input-group-text bg-#334155 border-end-0" : "input-group-text bg-white border-end-0"}>
                <i className="bi bi-search text-primary"></i>
              </span>

              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Search city..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                disabled={loading}
              />

              <button
                className="btn btn-primary px-4"
                type="submit"
                disabled={loading || !searchText.trim()}
              >
                Search
              </button>

            </div>

          </div>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
