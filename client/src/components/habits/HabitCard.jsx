import {
  FaTrash,
  FaCheck,
  FaFire,
} from "react-icons/fa";

function HabitCard({
  habit,
  onComplete,
  onDelete,
}) {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="card h-100 shadow-sm">
        <div className="card-body">

          <div className="d-flex justify-content-between mb-3">
            <span className="badge bg-light text-dark">
              {habit.frequency}
            </span>

            <span className="text-danger">
              <FaFire /> {habit.streak} Day Streak
            </span>
          </div>

          <h5>{habit.title}</h5>

          <p>{habit.description}</p>

          <div className="d-flex justify-content-between">

            {habit.completedToday ? (
              <span className="badge bg-success">
                Completed Today ✓
              </span>
            ) : (
              <button
                className="btn btn-success btn-sm"
                onClick={() => onComplete(habit._id)}
              >
                <FaCheck /> Check-in
              </button>
            )}

            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => onDelete(habit._id)}
            >
              <FaTrash />
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default HabitCard;