function EmptyGoals({ onCreate }) {
  return (
    <div className="card shadow-sm border-0 py-5 text-center">
      <div className="card-body">

        <div className="display-4">🎯</div>

        <h4>No goals defined</h4>

        <p className="text-secondary">
          Define milestones to keep yourself motivated!
        </p>

        <button
          className="btn btn-primary rounded-pill"
          onClick={onCreate}
        >
          Create Goal
        </button>

      </div>
    </div>
  );
}

export default EmptyGoals;