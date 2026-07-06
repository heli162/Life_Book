import {
  FaHeart,
  FaRegHeart,
  FaEdit,
  FaTrash,
  FaFilePdf,
  FaCalendarAlt,
} from "react-icons/fa";

function JournalCard({
  journal,
  MOODS,
  toggleFavorite,
  openEditModal,
  openDeleteConfirm,
  exportPDF,
}) {
  const moodObj =
    MOODS.find((m) => m.value === journal.mood) || MOODS[1];

  return (
    <div className="col-md-6 col-lg-4">
      <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden position-relative">

        {/* Favorite Button */}
        <button
          className="btn btn-link position-absolute top-0 end-0 p-3 text-danger z-3"
          onClick={() =>
            toggleFavorite(journal._id, journal.favorite)
          }
        >
          {journal.favorite ? (
            <FaHeart size={20} />
          ) : (
            <FaRegHeart
              size={20}
              className="text-white bg-dark bg-opacity-25 rounded-circle p-1"
              style={{ width: 28, height: 28 }}
            />
          )}
        </button>

        {/* Image */}
        {journal.image ? (
          <div style={{ height: "180px", overflow: "hidden" }}>
            <img
              src={journal.image}
              alt={journal.title}
              className="w-100 h-100 object-fit-cover"
            />
          </div>
        ) : (
          <div
            className="d-flex align-items-center justify-content-center bg-light text-muted"
            style={{ height: "180px" }}
          >
            <div className="text-center">
              <span className="display-6">
                {moodObj.icon}
              </span>

              <div className="small mt-1 text-uppercase fw-bold text-secondary">
                {journal.mood}
              </div>
            </div>
          </div>
        )}

        {/* Card Body */}
        <div className="card-body p-4 d-flex flex-column">

          {/* Mood + Date */}
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span
              className="badge rounded-pill d-flex align-items-center gap-1 border"
              style={{
                backgroundColor: `${moodObj.color}15`,
                color: moodObj.color,
                borderColor: `${moodObj.color}40`,
              }}
            >
              {moodObj.icon}
              {moodObj.label}
            </span>

            <span className="text-muted small d-flex align-items-center gap-1">
              <FaCalendarAlt size={12} />

              {new Date(
                journal.createdAt
              ).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>

          {/* Title */}
          <h5 className="fw-bold text-dark-emphasis mb-2">
            {journal.title}
          </h5>

          {/* Description */}
          <p
            className="text-secondary flex-grow-1"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              minHeight: "60px",
            }}
          >
            {journal.description}
          </p>
                    {/* Tags */}
          {journal.tags && journal.tags.length > 0 && (
            <div className="mb-3 d-flex flex-wrap gap-1">
              {journal.tags.map((tag, index) => (
                <span
                  key={index}
                  className="badge bg-light text-secondary border border-light-subtle rounded-pill"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Footer Buttons */}
          <div className="d-flex justify-content-between align-items-center pt-3 border-top mt-auto">

            <div className="d-flex gap-2">

              {/* Edit */}
              <button
                className="btn btn-sm btn-outline-secondary rounded-pill d-flex align-items-center gap-1"
                onClick={() => openEditModal(journal)}
              >
                <FaEdit size={12} />
                Edit
              </button>

              {/* Delete */}
              <button
                className="btn btn-sm btn-outline-danger rounded-pill d-flex align-items-center gap-1"
                onClick={() => openDeleteConfirm(journal._id)}
              >
                <FaTrash size={12} />
                Delete
              </button>

            </div>

            {/* Export PDF */}
            <button
              className="btn btn-sm btn-outline-primary rounded-pill d-flex align-items-center gap-1"
              onClick={() => exportPDF(journal)}
            >
              <FaFilePdf size={12} />
              PDF
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default JournalCard;