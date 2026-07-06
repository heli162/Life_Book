
import LatestJournal from "./LatestJournal";
import LatestMood from "./LatestMood";

function DashboardContent({ stats }) {
  return (
    <div className="row g-4">

      {/* Latest Journal */}
      <div className="col-lg-8">
        <LatestJournal
          latestJournal={stats.latestJournal}
        />
      </div>

      {/* Latest Mood */}
      <div className="col-lg-4">
        <LatestMood
          latestMood={stats.latestMood}
        />
      </div>

    </div>
  );
}

export default DashboardContent;

