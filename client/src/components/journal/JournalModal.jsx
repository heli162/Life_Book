import { MOODS } from "./moods";

function JournalModal({
  show,
  onClose,
  onSubmit,
  formData,
  setFormData,
  isEditMode,
  handleImageChange,
}) {
  if (!show) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0 shadow-lg rounded-3">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-bold">
              {isEditMode ? "Edit Journal Entry" : "Create New Journal Entry"}
            </h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <form onSubmit={onSubmit}>
            <div className="modal-body py-4">
              <div className="row g-3">

                {/* Title */}
                <div className="col-12">
                  <label className="form-label fw-semibold">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    required
                  />
                </div>

                {/* Mood */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Mood</label>
                  <select
                    className="form-select text-capitalize"
                    value={formData.mood}
                    onChange={(e) =>
                      setFormData({ ...formData, mood: e.target.value })
                    }
                  >
                    {MOODS.map((m) => (
                      <option key={m.value} value={m.value}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tags */}
                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.tags}
                    onChange={(e) =>
                      setFormData({ ...formData, tags: e.target.value })
                    }
                  />
                </div>

                {/* Description */}
                <div className="col-12">
                  <label className="form-label fw-semibold">
                    Description
                  </label>
                  <textarea
                    className="form-control"
                    rows="5"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                {/* Image */}
                <div className="col-12">
                  <label className="form-label fw-semibold">
                    Attach Image
                  </label>
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={handleImageChange}
                  />

                  {formData.image && (
                    <div className="mt-3 position-relative">
                      <img
                        src={formData.image}
                        alt="preview"
                        className="img-fluid rounded"
                        style={{ maxHeight: "250px" }}
                      />
                      <button
                        type="button"
                        className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2"
                        onClick={() =>
                          setFormData({ ...formData, image: "" })
                        }
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>

                {/* Favorite */}
                <div className="col-12">
                  <div className="form-check form-switch">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={formData.favorite}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          favorite: e.target.checked,
                        })
                      }
                    />
                    <label className="form-check-label">
                      Add to favorites ❤️
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer border-0">
              <button
                type="button"
                className="btn btn-light rounded-pill"
                onClick={onClose}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary rounded-pill">
                {isEditMode ? "Update" : "Create"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default JournalModal;