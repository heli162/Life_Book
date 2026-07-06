import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaBook,
  FaBullseye,
  FaCheckCircle,
  FaSmile,
  FaUser,
  FaUserShield,
  FaSun,
  FaMoon,
  FaBars,
  FaTimes
} from "react-icons/fa";
import "./Sidebar.css";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();
  
  // Theme state
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [accent, setAccent] = useState(localStorage.getItem("accent") || "indigo");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
    localStorage.setItem("accent", accent);
  }, [accent]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const menus = [
    { name: "Dashboard", path: "/dashboard", icon: <FaHome /> },
    { name: "Journal", path: "/journal", icon: <FaBook /> },
    { name: "Goals", path: "/goals", icon: <FaBullseye /> },
    { name: "Habits", path: "/habits", icon: <FaCheckCircle /> },
    { name: "Mood", path: "/mood", icon: <FaSmile /> },
    { name: "Profile", path: "/profile", icon: <FaUser /> },
  ];

  const accents = [
    { name: "indigo", color: "#6366f1" },
    { name: "emerald", color: "#10b981" },
    { name: "rose", color: "#f43fd6" },
    { name: "amber", color: "#f59e0b" },
    { name: "violet", color: "#8b5cf6" }
  ];

  return (
    <>
      <button className="mobile-hamburger" onClick={() => setSidebarOpen(!sidebarOpen)}>
        {sidebarOpen ? <FaTimes /> : <FaBars />}
      </button>

      <div className={`sidebar-container ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <h3>LifeBook</h3>
        </div>

        <div className="sidebar-menu">
          {menus.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`sidebar-link ${location.pathname === item.path ? "active" : ""}`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
        </div>

        <div className="sidebar-footer">
          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {theme === "light" ?
             <FaMoon /> : <FaSun />
             }
            <span>
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </span>
          </button>

          <div className="accent-picker">
            {accents.map((acc) => (
              <div
                key={acc.name}
                className={`accent-dot ${accent === acc.name ? "active" : ""}`}
                style={{ backgroundColor: acc.color }}
                onClick={() => setAccent(acc.name)}
                title={`Accent: ${acc.name}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mobile-bottom-nav">
        {menus.slice(0, 6).map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`mobile-bottom-link ${location.pathname === item.path ? "active" : ""}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </div>
    </>
  );
}

export default Sidebar;