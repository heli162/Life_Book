function EmptyHabits({ onCreate }) {
  return (
    <div className="card shadow-sm border-0 py-5 text-center">
      <div className="card-body">
        <div className="display-4">⚡</div>

        <h4>No habits setup</h4>

        <p className="text-secondary">
          Start building better routines today!
        </p>

        <button
          className="btn btn-primary rounded-pill"
          onClick={onCreate}
        >
          Create Habit
        </button>
      </div>
    </div>
  );
}

export default EmptyHabits;