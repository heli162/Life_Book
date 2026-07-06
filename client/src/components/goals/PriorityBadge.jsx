import { FaFlag } from "react-icons/fa";

function PriorityBadge({ priority }) {

  const getColor = () => {

    switch (priority) {

      case "High":
        return "bg-danger-subtle text-danger";

      case "Medium":
        return "bg-warning-subtle text-warning";

      default:
        return "bg-info-subtle text-info";
    }

  };

  return (
    <span className={`badge ${getColor()} rounded-pill`}>
      <FaFlag className="me-1" />
      {priority}
    </span>
  );
}

export default PriorityBadge;