
import React from "react";

function MoodModal({
  showModal,
  setShowModal,
  formData,
  setFormData,
  handleFormSubmit,
  MOODS,
}) {
  if (!showModal) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg rounded-3">

          {/* Header */}
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-bold">
              Log Your Mood
            </h5>

            <button
              type="button"
              className="btn-close"
              onClick={() => setShowModal(false)}
            ></button>
          </div>

          {/* Form */}
          <form onSubmit={handleFormSubmit}>
            <div className="modal-body">

              {/* Mood Select */}
              <div className="mb-3">
                <label className="form-label">
                  Select Mood
                </label>

                <select
                  className="form-select text-capitalize"
                  value={formData.mood}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      mood: e.target.value,
                    })
                  }
                >
                  {MOODS.map((mood) => (
                    <option
                      key={mood.value}
                      value={mood.value}
                    >
                      {mood.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Note */}
              <div className="mb-3">
                <label className="form-label">
                  Note (Optional)
                </label>

                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Write something about today..."
                  value={formData.note}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      note: e.target.value,
                    })
                  }
                />
              </div>

            </div>

            {/* Footer */}
            <div className="modal-footer border-0">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary"
              >
                Log Mood
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}

export default MoodModal;

