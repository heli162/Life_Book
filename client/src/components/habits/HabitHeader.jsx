import { FaPlus } from "react-icons/fa";

function HabitHeader({ onAdd }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h1 className="h2 fw-bold">Habit Tracker</h1>
        <p className="text-secondary">
          Track your daily routines, maintain streaks, and build discipline
        </p>
      </div>

      <button
        className="btn btn-primary rounded-pill px-4"
        onClick={onAdd}
      >
        <FaPlus className="me-2" />
        Add Habit
      </button>
    </div>
  );
}

export default HabitHeader;