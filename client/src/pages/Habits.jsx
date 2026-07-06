// import { useState, useEffect } from "react";
// import Layout from "../components/Layout";
// import api from "../../services/api";
// import { FaPlus, FaTrash, FaCheck, FaFire, FaCalendarAlt } from "react-icons/fa";
// import toast, { Toaster } from "react-hot-toast";

// function Habits() {
//   const [habits, setHabits] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     frequency: "Daily"
//   });

//   const fetchHabits = async () => {
//     setLoading(true);
//     try {
//       const res = await api.get("/habits");
//       if (res.data.success) {
//         setHabits(res.data.habits);
//       }
//     } catch (err) {
//       toast.error("Failed to load habits");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchHabits();
//   }, []);

//   const handleFormSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await api.post("/habits", formData);
//       if (res.data.success) {
//         toast.success("Habit created! ⚡");
//         setShowModal(false);
//         setFormData({ title: "", description: "", frequency: "Daily" });
//         fetchHabits();
//       }
//     } catch (err) {
//       toast.error("Failed to create habit");
//     }
//   };

//   const handleCompleteHabit = async (id) => {
//     try {
//       const res = await api.patch(`/habits/${id}/complete`);
//       if (res.data.success) {
//         toast.success("Habit checked off for today! Keep it up! 🔥");
//         fetchHabits();
//       }
//     } catch (err) {
//       toast.error("Failed to complete habit");
//     }
//   };

//   const handleDeleteHabit = async (id) => {
//     try {
//       const res = await api.delete(`/habits/${id}`);
//       if (res.data.success) {
//         toast.success("Habit deleted 🗑️");
//         fetchHabits();
//       }
//     } catch (err) {
//       toast.error("Failed to delete habit");
//     }
//   };

//   return (
//     <Layout>
//       <Toaster position="top-right" />
//       <div className="d-flex justify-content-between align-items-center mb-4">
//         <div>
//           <h1 className="h2 mb-1 fw-bold text-dark-emphasis">
//           Habit Tracker
//           </h1>
//           <p className="text-secondary">
//           Track your daily routines, maintain streaks, and build discipline
//           </p>
//         </div>
//         <button className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2 shadow-sm rounded-pill" onClick={() => setShowModal(true)}>
//           <FaPlus /> Add Habit
//         </button>
//       </div>

//       {loading ? (
//         <div className="text-center py-5">
//           <div className="spinner-border text-primary" role="status"></div>
//         </div>
//       ) : habits.length === 0 ? (
//         <div className="card shadow-sm border-0 py-5 text-center bg-white rounded-3">
//           <div className="card-body">
//             <div className="display-4 text-muted mb-3">⚡</div>
//             <h4>No habits setup</h4>
//             <p className="text-secondary">Start building better routines today!</p>
//             <button className="btn btn-primary rounded-pill mt-2" onClick={() => setShowModal(true)}>Create Habit</button>
//           </div>
//         </div>
//       ) : (
//         <div className="row g-4">
//           {habits.map((habit) => (
//             <div className="col-md-6 col-lg-4" key={habit._id}>
//               <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden transition-all">
//                 <div className="card-body p-4 d-flex flex-column">
//                   <div className="d-flex justify-content-between align-items-center mb-3">
//                     <span className="badge bg-light text-secondary border border-light-subtle rounded-pill">
//                       {habit.frequency}
//                     </span>
//                     <span className="text-danger fw-semibold d-flex align-items-center gap-1">
//                       <FaFire /> {habit.streak} Day Streak
//                     </span>
//                   </div>

//                   <h5 className="fw-bold text-dark-emphasis mb-2">{habit.title}</h5>
//                   <p className="text-secondary flex-grow-1">{habit.description}</p>

//                   <div className="d-flex justify-content-between align-items-center pt-3 border-top mt-auto">
//                     {habit.completedToday ? (
//                       <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2">
//                         Completed Today! ✓
//                       </span>
//                     ) : (
//                       <button className="btn btn-sm btn-success rounded-pill d-flex align-items-center gap-1" onClick={() => handleCompleteHabit(habit._id)}>
//                         <FaCheck size={12} /> Check-in Today
//                       </button>
//                     )}
//                     <button className="btn btn-sm btn-outline-danger rounded-pill d-flex align-items-center gap-1" onClick={() => handleDeleteHabit(habit._id)}>
//                       <FaTrash size={12} /> Delete
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* CREATE HABIT MODAL */}
//       {showModal && (
//         <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content border-0 shadow-lg rounded-3">
//               <div className="modal-header border-0 pb-0">
//                 <h5 className="modal-title fw-bold text-dark-emphasis">Create New Habit</h5>
//                 <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
//               </div>
//               <form onSubmit={handleFormSubmit}>
//                 <div className="modal-body py-4">
//                   <div className="row g-3">
//                     <div className="col-12">
//                       <label className="form-label fw-semibold text-secondary">Habit Title</label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         placeholder="e.g. Read 15 mins, Drink 3L water"
//                         value={formData.title}
//                         onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//                         required
//                       />
//                     </div>
//                     <div className="col-12">
//                       <label className="form-label fw-semibold text-secondary">Description</label>
//                       <textarea
//                         className="form-control"
//                         rows="3"
//                         placeholder="Brief details about the habit..."
//                         value={formData.description}
//                         onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                       ></textarea>
//                     </div>
//                     <div className="col-12">
//                       <label className="form-label fw-semibold text-secondary">Frequency</label>
//                       <select
//                         className="form-select"
//                         value={formData.frequency}
//                         onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
//                       >
//                         <option value="Daily">Daily</option>
//                         <option value="Weekly">Weekly</option>
//                         <option value="Monthly">Monthly</option>
//                       </select>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="modal-footer border-0 pt-0">
//                   <button type="button" className="btn btn-light rounded-pill px-4" onClick={() => setShowModal(false)}>Cancel</button>
//                   <button type="submit" className="btn btn-primary rounded-pill px-4">Create Habit</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}
//     </Layout>
//   );
// }

// export default Habits;
import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../../services/api";
import toast, { Toaster } from "react-hot-toast";

import HabitHeader from "../components/habits/HabitHeader";
import LoadingSpinner from "../components/habits/LoadingSpinner";
import EmptyHabits from "../components/habits/EmptyHabits";
import HabitList from "../components/habits/HabitList";
import HabitModal from "../components/habits/HabitModal";

function Habits() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    frequency: "Daily",
  });

  // Fetch Habits
  const fetchHabits = async () => {
    setLoading(true);

    try {
      const res = await api.get("/habits");

      if (res.data.success) {
        setHabits(res.data.habits);
      }
    } catch (err) {
      toast.error("Failed to load habits");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  // Create Habit
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/habits", formData);

      if (res.data.success) {
        toast.success("Habit created! ⚡");

        setShowModal(false);

        setFormData({
          title: "",
          description: "",
          frequency: "Daily",
        });

        fetchHabits();
      }
    } catch (err) {
      toast.error("Failed to create habit");
    }
  };

  // Complete Habit
  const handleCompleteHabit = async (id) => {
    try {
      const res = await api.patch(`/habits/${id}/complete`);

      if (res.data.success) {
        toast.success("Habit checked off! 🔥");
        fetchHabits();
      }
    } catch (err) {
      toast.error("Failed to complete habit");
    }
  };

  // Delete Habit
  const handleDeleteHabit = async (id) => {
    try {
      const res = await api.delete(`/habits/${id}`);

      if (res.data.success) {
        toast.success("Habit deleted 🗑️");
        fetchHabits();
      }
    } catch (err) {
      toast.error("Failed to delete habit");
    }
  };

  return (
    <Layout>
      <Toaster position="top-right" />

      <HabitHeader onAdd={() => setShowModal(true)} />

      {loading ? (
        <LoadingSpinner />
      ) : habits.length === 0 ? (
        <EmptyHabits onCreate={() => setShowModal(true)} />
      ) : (
        <HabitList
          habits={habits}
          onComplete={handleCompleteHabit}
          onDelete={handleDeleteHabit}
        />
      )}

      <HabitModal
        showModal={showModal}
        setShowModal={setShowModal}
        formData={formData}
        setFormData={setFormData}
        handleFormSubmit={handleFormSubmit}
      />
    </Layout>
  );
}

export default Habits;