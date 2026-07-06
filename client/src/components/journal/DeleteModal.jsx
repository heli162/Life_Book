function DeleteModal({ show, onClose, onConfirm }) {
  if (!show) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: "400px" }}>
        <div className="modal-content border-0 shadow-lg rounded-3 text-center p-4">

          <div className="modal-body">
            <div className="display-4 text-danger mb-3">🗑️</div>
            <h4 className="fw-bold">Delete Entry?</h4>
            <p className="text-secondary">
              This action cannot be undone.
            </p>

            <div className="d-flex justify-content-center gap-3 mt-4">
              <button
                className="btn btn-light rounded-pill px-4"
                onClick={onClose}
              >
                Cancel
              </button>

              <button
                className="btn btn-danger rounded-pill px-4"
                onClick={onConfirm}
              >
                Delete
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default DeleteModal;