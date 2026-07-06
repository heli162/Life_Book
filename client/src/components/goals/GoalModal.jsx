import React from "react";

function GoalModal({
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
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-bold text-dark-emphasis">
              Create New Goal
            </h5>

            <button
              type="button"
              className="btn-close"
              onClick={() => setShowModal(false)}
            ></button>
          </div>

          <form onSubmit={handleFormSubmit}>
            <div className="modal-body py-4">
              <div className="row g-3">

                {/* Goal Title */}
                <div className="col-12">
                  <label className="form-label fw-semibold text-secondary">
                    Goal Title
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="What do you want to achieve?"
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
                    placeholder="Brief explanation of your goal..."
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                    required
                  ></textarea>
                </div>

                {/* Target Date */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold text-secondary">
                    Target Date
                  </label>

                  <input
                    type="date"
                    className="form-control"
                    value={formData.targetDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        targetDate: e.target.value,
                      })
                    }
                  />
                </div>

                {/* Priority */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold text-secondary">
                    Priority
                  </label>

                  <select
                    className="form-select"
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        priority: e.target.value,
                      })
                    }
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

              </div>
            </div>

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
                Create Goal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default GoalModal;