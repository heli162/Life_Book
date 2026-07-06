
import { FaTrash, FaCalendarAlt } from "react-icons/fa";

function MoodCard({ log, MOODS, onDelete }) {
  const moodObj =
    MOODS.find((m) => m.value === log.mood) || MOODS[1];

  return (
    <div className="col-md-6 col-lg-4">
      <div className="card border-0 shadow-sm rounded-3 h-100">
        <div className="card-body p-4 d-flex align-items-center gap-3">

          {/* Mood Icon */}
          <div
            className="rounded-circle p-3 d-flex align-items-center justify-content-center"
            style={{
              backgroundColor: `${moodObj.color}20`,
            }}
          >
            {moodObj.icon}
          </div>

          {/* Mood Details */}
          <div className="flex-grow-1">

            <div className="d-flex justify-content-between align-items-start">

              <div>
                <h6 className="fw-bold text-capitalize mb-1">
                  {log.mood}
                </h6>

                <small className="text-muted d-flex align-items-center gap-1">
                  <FaCalendarAlt size={10} />
                  {new Date(log.createdAt).toLocaleDateString()}
                </small>
              </div>

              <button
                className="btn btn-link text-danger p-0"
                onClick={() => onDelete(log._id)}
              >
                <FaTrash />
              </button>

            </div>

            {log.note && log.note.length > 0 && (
              <p className="text-secondary small mt-2 mb-0">
                "{log.note.join(", ")}"
              </p>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}

export default MoodCard;
