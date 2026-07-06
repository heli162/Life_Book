import {
  FaTrash,
  FaCheck,
  FaCalendarAlt
} from "react-icons/fa";

import PriorityBadge from "./PriorityBadge";

function GoalCard({
  goal,
  onComplete,
  onDelete
}) {
  return (
    <div className="col-md-6 col-lg-4">

      <div className="card h-100 shadow-sm">

        <div className="card-body">

          <div className="d-flex justify-content-between mb-3">

            <PriorityBadge priority={goal.priority} />

            <span
              className={`badge ${
                goal.status === "Completed"
                  ? "bg-success"
                  : "bg-secondary"
              }`}
            >
              {goal.status}
            </span>

          </div>

          <h5
            className={
              goal.status === "Completed"
                ? "text-decoration-line-through"
                : ""
            }
          >
            {goal.title}
          </h5>

          <p>{goal.description}</p>

          {goal.targetDate && (
            <p className="small text-muted">
              <FaCalendarAlt />{" "}
              {new Date(goal.targetDate).toLocaleDateString()}
            </p>
          )}

          <div className="d-flex justify-content-between">

            {goal.status !== "Completed" ? (
              <button
                className="btn btn-success btn-sm"
                onClick={() => onComplete(goal._id)}
              >
                <FaCheck /> Mark Done
              </button>
            ) : (
              <span className="text-success">
                Completed 🎉
              </span>
            )}

            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => onDelete(goal._id)}
            >
              <FaTrash />
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default GoalCard;