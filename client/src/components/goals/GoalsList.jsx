import GoalCard from "./GoalCard";

function GoalsList({
  goals,
  onComplete,
  onDelete,
}) {
  return (
    <div className="row g-4">

      {goals.map((goal) => (

        <GoalCard
          key={goal._id}
          goal={goal}
          onComplete={onComplete}
          onDelete={onDelete}
        />

      ))}

    </div>
  );
}

export default GoalsList;