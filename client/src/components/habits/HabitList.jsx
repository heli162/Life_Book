import HabitCard from "./HabitCard";

function HabitList({
  habits,
  onComplete,
  onDelete,
}) {
  return (
    <div className="row g-4">
      {habits.map((habit) => (
        <HabitCard
          key={habit._id}
          habit={habit}
          onComplete={onComplete}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default HabitList;