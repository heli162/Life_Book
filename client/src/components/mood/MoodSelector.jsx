import React from "react";

function MoodSelector({
  MOODS,
  formData,
  setFormData,
  setShowModal,
}) {
  return (
    <div className="card shadow-sm border-0 mb-4 p-4 text-center">
      <h5 className="fw-bold mb-3">
        How are you feeling right now?
      </h5>

      <div className="d-flex justify-content-center gap-3 flex-wrap">
        {MOODS.map((mood) => {
          const Icon = mood.icon;

          return (
            <button
              key={mood.value}
              className="btn btn-outline-light border rounded-3 p-3 d-flex flex-column align-items-center"
              style={{ width: "100px", background: "white" }}
              onClick={() => {
                setFormData({
                  ...formData,
                  mood: mood.value,
                });

                setShowModal(true);
              }}
            >
              <Icon
                className={mood.className}
                size={24}
              />

              <span className="small fw-semibold">
                {mood.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default MoodSelector;