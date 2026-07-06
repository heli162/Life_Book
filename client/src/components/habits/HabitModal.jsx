import React from "react";

function HabitModal({
  showModal,
  setShowModal,
  formData,
  setFormData,
  handleFormSubmit,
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
            <h5 className="modal-title fw-bold text-dark-emphasis">
              Create New Habit
            </h5>

            <button
              type="button"
              className="btn-close"
              onClick={() => setShowModal(false)}
            ></button>
          </div>

          {/* Form */}
          <form onSubmit={handleFormSubmit}>
            <div className="modal-body py-4">
              <div className="row g-3">

                {/* Habit Title */}
                <div className="col-12">
                  <label className="form-label fw-semibold text-secondary">
                    Habit Title
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Read 15 mins, Drink 3L Water"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        title: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                {/* Description */}
                <div className="col-12">
                  <label className="form-label fw-semibold text-secondary">
                    Description
                  </label>

                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Brief details about the habit..."
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                  />
                </div>

                {/* Frequency */}
                <div className="col-12">
                  <label className="form-label fw-semibold text-secondary">
                    Frequency
                  </label>

                  <select
                    className="form-select"
                    value={formData.frequency}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        frequency: e.target.value,
                      })
                    }
                  >
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                  </select>
                </div>

              </div>
            </div>

            {/* Footer */}
            <div className="modal-footer border-0 pt-0">
              <button
                type="button"
                className="btn btn-light rounded-pill px-4"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-primary rounded-pill px-4"
              >
                Create Habit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default HabitModal;