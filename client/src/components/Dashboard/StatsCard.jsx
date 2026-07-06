
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

function StatsCard({
  title,
  count,
  icon,
  color,
  link,
  buttonText,
}) {
  return (
    <Link
      to={link}
      className="text-decoration-none text-dark"
    >
      <div
        className="card shadow-sm border-0 p-4 bg-white h-100"
        style={{ cursor: "pointer" }}
      >
        <div className="d-flex align-items-center justify-content-between mb-3">
          <span className="text-muted fw-bold small text-uppercase">
            {title}
          </span>

          <div
            className={`rounded-circle p-2 bg-${color} bg-opacity-10 text-${color}`}
          >
            {icon}
          </div>
        </div>

        <h2 className="fw-bold mb-0 text-dark-emphasis">
          {count}
        </h2>

        <small
          className={`text-${color} mt-3 d-flex align-items-center gap-1`}
        >
          {buttonText}
          <FaArrowRight size={10} />
        </small>
      </div>
    </Link>
  );
}

export default StatsCard;

