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
    icon: FaSmile,
    color: "#ffc107",
    className: "text-warning",
  },
  {
    value: "neutral",
    label: "Neutral",
    icon: FaMeh,
    color: "#6c757d",
    className: "text-secondary",
  },
  {
    value: "excited",
    label: "Excited",
    icon: FaLaughBeam,
    color: "#198754",
    className: "text-success",
  },
  {
    value: "angry",
    label: "Angry",
    icon: FaAngry,
    color: "#dc3545",
    className: "text-danger",
  },
  {
    value: "sad",
    label: "Sad",
    icon: FaSadTear,
    color: "#0d6efd",
    className: "text-primary",
  },
];