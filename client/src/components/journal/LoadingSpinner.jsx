
function LoadingSpinner() {
  return (
    <div className="text-center py-5">
      <div
        className="spinner-border text-primary"
        role="status"
      >
        <span className="visually-hidden">Loading...</span>
      </div>

      <p className="text-secondary mt-3">
        Loading journal entries...
      </p>
    </div>
  );
}

export default LoadingSpinner;

