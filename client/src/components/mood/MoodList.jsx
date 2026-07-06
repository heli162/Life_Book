
import MoodCard from "./MoodCard";

function MoodList({ moodLogs, MOODS, onDelete }) {
  return (
    <div className="row g-3">
      {moodLogs.map((log) => (
        <MoodCard
          key={log._id}
          log={log}
          MOODS={MOODS}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default MoodList;
