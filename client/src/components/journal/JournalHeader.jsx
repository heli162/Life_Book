
import { FaPlus } from "react-icons/fa";

function JournalHeader({ onAdd }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
      <div>
        <h1 className="h2 mb-1 fw-bold text-dark-emphasis">
          My Journal
        </h1>

        <p className="text-secondary">
          Capture your daily thoughts, feelings, and memories
        </p>
      </div>

      <button
        className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2 shadow-sm rounded-pill"
        onClick={onAdd}
      >
        <FaPlus />
        Add New Entry
      </button>
    </div>
  );
}

export default JournalHeader;

