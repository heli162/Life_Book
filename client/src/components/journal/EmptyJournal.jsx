
import { FaBookOpen, FaPlus } from "react-icons/fa";

function EmptyJournal({ onCreate }) {
  return (
    <div className="card shadow-sm border-0 py-5 text-center bg-white rounded-3">
      <div className="card-body">

        <div className="display-4 text-primary mb-3">
          <FaBookOpen />
        </div>

        <h4 className="fw-bold text-dark-emphasis">
          No Journal Entries Found
        </h4>

        <p className="text-secondary mb-4">
          Start writing your first journal and capture your memories.
        </p>

        <button
          className="btn btn-primary rounded-pill px-4 d-inline-flex align-items-center gap-2"
          onClick={onCreate}
        >
          <FaPlus />
          Create First Entry
        </button>

      </div>
    </div>
  );
}

export default EmptyJournal;

