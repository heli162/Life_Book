import {
  FaSmile,
  FaMeh,
  FaLaughBeam,
  FaAngry,
  FaSadTear,
} from "react-icons/fa";

export const MOODS = [
  {
    value: "happy",
    label: "Happy",
    icon: <FaSmile className="text-warning" />,
    color: "#ffc107",
  },
  {
    value: "neutral",
    label: "Neutral",
    icon: <FaMeh className="text-secondary" />,
    color: "#6c757d",
  },
  {
    value: "excited",
    label: "Excited",
    icon: <FaLaughBeam className="text-success" />,
    color: "#198754",
  },
  {
    value: "angry",
    label: "Angry",
    icon: <FaAngry className="text-danger" />,
    color: "#dc3545",
  },
  {
    value: "sad",
    label: "Sad",
    icon: <FaSadTear className="text-primary" />,
    color: "#0d6efd",
  },
];  