import { FaPlus } from "react-icons/fa";

function GoalHeader({ onAdd }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h1 className="h2 fw-bold">My Goals</h1>
        <p className="text-secondary">
          Set milestones, prioritize tasks, and track your progress
        </p>
      </div>

      <button
        className="btn btn-primary rounded-pill px-4"
        onClick={onAdd}
      >
        <FaPlus className="me-2" />
        Add Goal
      </button>
    </div>
  );
}

export default GoalHeader;