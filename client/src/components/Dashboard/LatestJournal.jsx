
import { Link } from "react-router-dom";
import { FaUser } from "react-icons/fa";

function LatestMood({ latestMood }) {
  const getMoodEmoji = (mood) => {
    switch (mood) {
      case "happy":
        return "😊";
      case "neutral":
        return "😐";
      case "excited":
        return "🤩";
      case "angry":
        return "😡";
      case "sad":
        return "😢";
      default:
        return "🙂";
    }
  };

  return (
    <div className="card border-0 shadow-sm p-4 bg-white rounded-3 h-100">
      <h5 className="fw-bold text-dark-emphasis mb-4">
        Latest Mood Log
      </h5>

      {latestMood ? (
        <>
          <div className="text-center py-3">
            <span className="display-3 d-inline-block mb-2">
              {getMoodEmoji(latestMood.mood)}
            </span>

            <h5 className="fw-bold text-capitalize text-dark-emphasis">
              {latestMood.mood}
            </h5>

            {latestMood.note &&
              latestMood.note.length > 0 && (
                <p className="text-secondary small mt-2 fst-italic">
                  "{latestMood.note.join(", ")}"
                </p>
              )}

            <div className="mt-4 pt-3 border-top">
              <Link
                to="/mood"
                className="btn btn-sm btn-outline-info rounded-pill px-3"
              >
                Update Mood
              </Link>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="text-center py-4">
            <p className="text-secondary">
              No mood logged today.
            </p>

            <Link
              to="/mood"
              className="btn btn-sm btn-outline-info rounded-pill px-3 mt-2"
            >
              Log Current Mood
            </Link>
          </div>
        </>
      )}

      <div className="mt-4 pt-4 border-top text-center">
        <Link
          to="/profile"
          className="btn btn-outline-secondary btn-sm rounded-pill w-100 d-flex align-items-center justify-content-center gap-2"
        >
          <FaUser />
          Manage Profile Settings
        </Link>
      </div>
    </div>
  );
}

export default LatestMood;

