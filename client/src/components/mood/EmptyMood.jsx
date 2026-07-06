function EmptyMood({ onCreate }) {
  return (
    <div className="card text-center p-5 shadow-sm">
      <div className="display-4">🔮</div>

      <h4>No Mood Entries</h4>

      <p>Log your first mood.</p>

      <button
        className="btn btn-primary"
        onClick={onCreate}
      >
        Log Mood
      </button>
    </div>
  );
}

export default EmptyMood;