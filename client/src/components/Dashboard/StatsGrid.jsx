import {
  FaBook,
  FaBullseye,
  FaCheckCircle,
  FaSmile,
} from "react-icons/fa";

import StatsCard from "./StatsCard";

function StatsGrid({ stats }) {
  return (
    <div className="row g-4 mb-5">

      {/* Journals */}
      <div className="col-md-6 col-lg-3">
        <StatsCard
          title="Journals"
          count={stats.totalJournals}
          icon={<FaBook size={18} />}
          color="primary"
          link="/journal"
          buttonText="Manage Journal"
        />
      </div>

      {/* Goals */}
      <div className="col-md-6 col-lg-3">
        <StatsCard
          title="Goals"
          count={stats.totalGoals}
          icon={<FaBullseye size={18} />}
          color="success"
          link="/goals"
          buttonText="Track Milestones"
        />
      </div>

      {/* Habits */}
      <div className="col-md-6 col-lg-3">
        <StatsCard
          title="Habits"
          count={stats.totalHabits}
          icon={<FaCheckCircle size={18} />}
          color="warning"
          link="/habits"
          buttonText="Maintain Streaks"
        />
      </div>

      {/* Mood */}
      <div className="col-md-6 col-lg-3">
        <StatsCard
          title="Mood Logs"
          count={stats.totalMoods}
          icon={<FaSmile size={18} />}
          color="info"
          link="/mood"
          buttonText="Check-in Mood"
        />
      </div>

    </div>
  );
}

export default StatsGrid;