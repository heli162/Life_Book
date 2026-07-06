import JournalCard from "./JournalCard";

function JournalList({
  journals,
  MOODS,
  toggleFavorite,
  openEditModal,
  openDeleteConfirm,
  exportPDF,
}) {
  return (
    <div className="row g-4">
      {journals.map((journal) => (
        <JournalCard
          key={journal._id}
          journal={journal}
          MOODS={MOODS}
          toggleFavorite={toggleFavorite}
          openEditModal={openEditModal}
          openDeleteConfirm={openDeleteConfirm}
          exportPDF={exportPDF}
        />
      ))}
    </div>
  );
}

export default JournalList;