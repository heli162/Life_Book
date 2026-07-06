import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const { user } = useSelector((state) => state.auth);

  return (
    <nav className="navbar bg-white px-4 py-3 shadow-sm">
      <h4>Dashboard</h4>

      <div className="d-flex align-items-center ms-auto">
        <img
          src={
            user?.profileImage ||
            `https://ui-avatars.com/api/?name=${user?.name || "User"}`
          }
          alt="Profile"
          width="45"
          height="45"
          className="rounded-circle"
        />

        <div className="ms-3">
          <h6 className="mb-0">{user?.name}</h6>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;