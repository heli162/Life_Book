
import {
  FaUser,
  FaEnvelope,
  FaShieldAlt,
} from "react-icons/fa";

function ProfileForm({
  profile,
  setProfile,
  handleUpdate,
  saving,
}) {
  return (
    <div className="card border-0 shadow-sm p-4 bg-white rounded-3 h-100">
      <h5 className="fw-bold mb-4">
        Edit Profile Settings
      </h5>

      <form onSubmit={handleUpdate}>
        <div className="row g-3">

          {/* Name */}
          <div className="col-12">
            <label className="form-label fw-semibold text-secondary">
              <FaUser className="me-2 text-muted" />
              Display Name
            </label>

            <input
              type="text"
              className="form-control py-2"
              value={profile.name}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  name: e.target.value,
                })
              }
              required
            />
          </div>

          {/* Email */}
          <div className="col-12">
            <label className="form-label fw-semibold text-secondary">
              <FaEnvelope className="me-2 text-muted" />
              Registered Email Address
            </label>

            <input
              type="email"
              className="form-control py-2 bg-light text-muted"
              value={profile.email}
              disabled
            />

            <small className="text-muted">
              Account emails cannot be changed.
            </small>
          </div>

          {/* Role */}
          <div className="col-12">
            <label className="form-label fw-semibold text-secondary">
              <FaShieldAlt className="me-2 text-muted" />
              Role
            </label>

            <input
              type="text"
              className="form-control py-2 bg-light text-muted"
              value={profile.role}
              disabled
            />
          </div>

        </div>

        <div className="mt-4 pt-3 border-top text-end">
          <button
            type="submit"
            className="btn btn-primary rounded-pill px-5 py-2"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProfileForm;

