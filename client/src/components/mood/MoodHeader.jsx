import { FaPlus } from "react-icons/fa";

function MoodHeader({ onAdd }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h1 className="h2 fw-bold">Mood Tracker</h1>

        <p className="text-secondary">
          Track how you feel daily and reflect on emotional trends
        </p>
      </div>

      <button
        className="btn btn-primary rounded-pill"
        onClick={onAdd}
      >
        <FaPlus className="me-2" />
        Log Mood
      </button>
    </div>
  );
}

export default MoodHeader;