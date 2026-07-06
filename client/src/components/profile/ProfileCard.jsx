
import { FaCamera, FaSignOutAlt } from "react-icons/fa";

function ProfileCard({
  profile,
  handleImageChange,
  handleLogout,
}) {
  return (
    <div className="card border-0 shadow-sm text-center p-4 bg-white rounded-3 h-100">
      <div className="card-body">

        {/* Profile Image */}
        <div className="position-relative d-inline-block mb-3">
          <img
            src={
              profile.profilImage ||
              `https://ui-avatars.com/api/?name=${profile.name || "User"}&size=150`
            }
            alt="Profile"
            className="rounded-circle border border-3 border-light shadow-sm"
            style={{
              width: "150px",
              height: "150px",
              objectFit: "cover",
            }}
          />

          {/* Upload Button */}
          <label
            htmlFor="profileImageInput"
            className="btn btn-primary btn-sm rounded-circle position-absolute bottom-0 end-0 p-2 shadow-sm"
            style={{ cursor: "pointer" }}
          >
            <FaCamera size={14} />
          </label>

          <input
            id="profileImageInput"
            type="file"
            accept="image/*"
            className="d-none"
            onChange={handleImageChange}
          />
        </div>

        {/* Name */}
        <h4 className="fw-bold mb-1">
          {profile.name}
        </h4>

        {/* Email */}
        <p className="text-secondary mb-3">
          {profile.email}
        </p>

        {/* Role */}
        <span className="badge bg-secondary rounded-pill px-3 py-2 text-uppercase">
          {profile.role}
        </span>

        {/* Logout */}
        <div className="mt-4 pt-3 border-top">
          <button
            className="btn btn-outline-danger rounded-pill w-100 d-flex align-items-center justify-content-center gap-2"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            Sign Out
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProfileCard;

