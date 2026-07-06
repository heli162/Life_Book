
import { FaSearch, FaHeart } from "react-icons/fa";

function SearchFilter({
  search,
  setSearch,
  moodFilter,
  setMoodFilter,
  favoritesOnly,
  setFavoritesOnly,
  MOODS,
}) {
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div className="card shadow-sm border-0 mb-4 p-3 bg-white rounded-3">
      <div className="row g-3 align-items-center">

        {/* Search */}
        <div className="col-md-4">
          <div className="input-group">
            <span className="input-group-text bg-light border-0">
              <FaSearch className="text-muted" />
            </span>

            <input
              type="text"
              className="form-control bg-light border-0"
              placeholder="Search by title..."
              value={search}
              onChange={handleSearchChange}
            />
          </div>
        </div>

        {/* Mood Filter */}
        <div className="col-md-6 d-flex align-items-center gap-2 flex-wrap">

          <span className="text-secondary fw-semibold small me-2">
            Mood:
          </span>

          <button
            className={`btn btn-sm rounded-pill px-3 ${
              moodFilter === "" ? "btn-dark" : "btn-light"
            }`}
            onClick={() => setMoodFilter("")}
          >
            All
          </button>

          {MOODS.map((mood) => {
            const Icon = mood.icon;

            return (
              <button
                key={mood.value}
                className={`btn btn-sm rounded-pill px-3 d-flex align-items-center gap-1 ${
                  moodFilter === mood.value
                    ? "btn-primary text-white"
                    : "btn-light"
                }`}
                onClick={() => setMoodFilter(mood.value)}
              >
                <Icon />

                {mood.label}
              </button>
            );
          })}
        </div>

        {/* Favorites */}
        <div className="col-md-2 text-md-end">
          <button
            className={`btn btn-sm rounded-pill px-3 w-100 ${
              favoritesOnly
                ? "btn-danger text-white"
                : "btn-outline-danger"
            }`}
            onClick={() => setFavoritesOnly(!favoritesOnly)}
          >
            <FaHeart className="me-1" />
            Favorites
          </button>
        </div>

      </div>
    </div>
  );
}

export default SearchFilter;

