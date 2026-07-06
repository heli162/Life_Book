
import { Link } from "react-router-dom";

function LatestJournal({ latestJournal }) {
  return (
    <div className="card border-0 shadow-sm p-4 bg-white rounded-3 h-100">
      <h5 className="fw-bold text-dark-emphasis mb-4">
        Latest Journal Entry
      </h5>

      {latestJournal ? (
        <div className="d-flex flex-column h-100 justify-content-between">

          <div>

            {latestJournal.image && (
              <div
                className="mb-3 rounded overflow-hidden"
                style={{ maxHeight: "200px" }}
              >
                <img
                  src={latestJournal.image}
                  alt={latestJournal.title}
                  className="w-100 object-fit-cover"
                  style={{ maxHeight: "200px" }}
                />
              </div>
            )}

            <h4 className="fw-bold text-dark-emphasis">
              {latestJournal.title}
            </h4>

            <p className="text-secondary">
              {latestJournal.description}
            </p>

          </div>

          <div className="mt-4 pt-3 border-top d-flex justify-content-between align-items-center">

            <span className="text-muted small">
              Logged on:{" "}
              {new Date(
                latestJournal.createdAt
              ).toLocaleDateString()}
            </span>

            <Link
              to="/journal"
              className="btn btn-sm btn-primary rounded-pill px-3"
            >
              View All Journals
            </Link>

          </div>
        </div>
      ) : (
        <div className="text-center py-5">
          <p className="text-secondary">
            You haven't created any journal entries yet.
          </p>

          <Link
            to="/journal"
            className="btn btn-sm btn-primary rounded-pill px-3 mt-2"
          >
            Write First Entry
          </Link>
        </div>
      )}
    </div>
  );
}

export default LatestJournal;

