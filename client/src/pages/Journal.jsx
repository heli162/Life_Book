// import { useState, useEffect } from "react";
// import Layout from "../components/Layout";
// import api from "../../services/api";
// import { 
//   FaSearch, FaHeart, FaRegHeart, FaPlus, FaEdit, FaTrash, 
//   FaFilePdf, FaSmile, FaMeh, FaLaughBeam, FaAngry, FaSadTear, FaCalendarAlt
// } from "react-icons/fa";
// import toast, { Toaster } from "react-hot-toast";
// import jsPDF from "jspdf";

// const MOODS = [
//   { value: "happy", label: "Happy", icon: <FaSmile className="text-warning" />, color: "#ffc107" },
//   { value: "neutral", label: "Neutral", icon: <FaMeh className="text-secondary" />, color: "#6c757d" },
//   { value: "excited", label: "Excited", icon: <FaLaughBeam className="text-success" />, color: "#198754" },
//   { value: "angry", label: "Angry", icon: <FaAngry className="text-danger" />, color: "#dc3545" },
//   { value: "sad", label: "Sad", icon: <FaSadTear className="text-primary" />, color: "#0d6efd" }
// ];

// function Journal() {
//   const [journals, setJournals] = useState([]);
//   const [loading, setLoading] = useState(false);
  
//   // Search & Filter state
//   const [search, setSearch] = useState("");
//   const [moodFilter, setMoodFilter] = useState("");
//   const [favoritesOnly, setFavoritesOnly] = useState(false);
  
//   // Pagination state
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [limit] = useState(6); // 6 cards per page
//   const [totalItems, setTotalItems] = useState(0);

//   // Modal & Form state
//   const [showModal, setShowModal] = useState(false);
//   const [isEditMode, setIsEditMode] = useState(false);
//   const [currentId, setCurrentId] = useState(null);
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     mood: "neutral",
//     tags: "",
//     image: "",
//     favorite: false
//   });

//   // Delete Confirmation state
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [deleteId, setDeleteId] = useState(null);

//   // Fetch journals
//   const fetchJournals = async () => {
//     setLoading(true);
//     try {
//       // Build query string matching the backend requirements
//       let url = `/journals?page=${page}&limit=${limit}&search=${search}`;
//       if (moodFilter) {
//         url += `&mood=${moodFilter}`;
//       }
      
//       const res = await api.get(url);
//       if (res.data.success) {
//         let fetched = res.data.journals;
//         // If frontend filter for favorites is on
//         if (favoritesOnly) {
//           fetched = fetched.filter(item => item.favorite);
//         }
//         setJournals(fetched);
//         setTotalPages(res.data.totalPages);
//         setTotalItems(res.data.total);
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to load journals");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchJournals();
//   }, [page, search, moodFilter, favoritesOnly]);

//   // Handle Search Input Change (Debounced search could be nice, but simple change works)
//   const handleSearchChange = (e) => {
//     setSearch(e.target.value);
//     setPage(1);
//   };

//   const handleMoodFilter = (mood) => {
//     setMoodFilter(mood);
//     setPage(1);
//   };

//   // Toggle Favorite Status
//   const toggleFavorite = async (id, currentStatus) => {
//     try {
//       const res = await api.put(`/journals/${id}`, { favorite: !currentStatus });
//       if (res.data.success) {
//         toast.success(res.data.updatedJournal.favorite ? "Added to favorites ❤️" : "Removed from favorites");
//         fetchJournals();
//       }
//     } catch (err) {
//       toast.error("Failed to update status");
//     }
//   };

//   // Image File Upload Preview
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       if (file.size > 2 * 1024 * 1024) {
//         toast.error("File size must be under 2MB");
//         return;
//       }
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setFormData({
//           ...formData,
//           image: reader.result // Base64 representation of the image
//         });
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   // Reset form
//   const resetForm = () => {
//     setFormData({
//       title: "",
//       description: "",
//       mood: "neutral",
//       tags: "",
//       image: "",
//       favorite: false
//     });
//     setIsEditMode(false);
//     setCurrentId(null);
//   };

//   // Open modal for Create
//   const openCreateModal = () => {
//     resetForm();
//     setIsEditMode(false);
//     setShowModal(true);
//   };

//   // Open modal for Edit
//   const openEditModal = (journal) => {
//     setFormData({
//       title: journal.title,
//       description: journal.description,
//       mood: journal.mood,
//       tags: journal.tags ? journal.tags.join(", ") : "",
//       image: journal.image || "",
//       favorite: journal.favorite || false
//     });
//     setCurrentId(journal._id);
//     setIsEditMode(true);
//     setShowModal(true);
//   };

//   // Submit Add/Edit form
//   const handleFormSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const payload = {
//         ...formData,
//         tags: formData.tags.split(",").map(t => t.trim()).filter(Boolean)
//       };

//       if (isEditMode) {
//         const res = await api.put(`/journals/${currentId}`, payload);
//         if (res.data.success) {
//           toast.success("Journal updated successfully! ✨");
//           setShowModal(false);
//           fetchJournals();
//         }
//       } else {
//         const res = await api.post("/journals", payload);
//         if (res.data.success) {
//           toast.success("Journal created successfully! 📝");
//           setShowModal(false);
//           fetchJournals();
//         }
//       }
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Operation failed");
//     }
//   };

//   // Open Delete Confirmation
//   const openDeleteConfirm = (id) => {
//     setDeleteId(id);
//     setShowDeleteModal(true);
//   };

//   // Execute Delete
//   const handleDelete = async () => {
//     try {
//       const res = await api.delete(`/journals/${deleteId}`);
//       if (res.data.success) {
//         toast.success("Journal entry deleted 🗑️");
//         setShowDeleteModal(false);
//         fetchJournals();
//       }
//     } catch (err) {
//       toast.error("Failed to delete journal");
//     }
//   };

//   // Export PDF functionality
//   const exportPDF = (journal) => {
//     const doc = new jsPDF();

//     // Set styling and margins
//     doc.setFillColor(248, 249, 250);
//     doc.rect(0, 0, 210, 297, "F");

//     // Title
//     doc.setFont("Helvetica", "bold");
//     doc.setFontSize(22);
//     doc.setTextColor(33, 37, 41);
//     doc.text(journal.title, 20, 30);

//     // Metadata: Mood & Date
//     doc.setFont("Helvetica", "normal");
//     doc.setFontSize(10);
//     doc.setTextColor(108, 117, 125);
//     const dateStr = new Date(journal.createdAt).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "long",
//       day: "numeric"
//     });
//     doc.text(`Mood: ${journal.mood.toUpperCase()}   |   Date: ${dateStr}`, 20, 40);

//     // Divider Line
//     doc.setDrawColor(222, 226, 230);
//     doc.setLineWidth(0.5);
//     doc.line(20, 45, 190, 45);

//     // Description text
//     doc.setFont("Helvetica", "normal");
//     doc.setFontSize(12);
//     doc.setTextColor(49, 53, 59);
    
//     // Split description into multi-lines to fit PDF width
//     const splitDescription = doc.splitTextToSize(journal.description, 170);
//     doc.text(splitDescription, 20, 55);

//     // Image integration (if Base64 exists)
//     if (journal.image) {
//       try {
//         const yOffset = 55 + (splitDescription.length * 7) + 10;
//         doc.text("Attached Image Preview:", 20, yOffset);
//         // Add image to pdf (base64 starts with data:image/jpeg;base64, or similar)
//         doc.addImage(journal.image, "JPEG", 20, yOffset + 5, 100, 75);
//       } catch (err) {
//         console.error("PDF Image insert error:", err);
//       }
//     }

//     // Save PDF
//     doc.save(`Journal_${journal.title.replace(/\s+/g, "_")}.pdf`);
//     toast.success("PDF exported successfully! 📄");
//   };

//   return (
//     <Layout>
//       <Toaster position="top-right" reverseOrder={false} />
      
//       {/* Upper header section */}
//       <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
//         <div>
//           <h1 className="h2 mb-1 fw-bold text-dark-emphasis">My Journal</h1>
//           <p className="text-secondary">Capture your daily thoughts, feelings, and memories</p>
//         </div>
//         <button className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2 shadow-sm rounded-pill" onClick={openCreateModal}>
//           <FaPlus /> Add New Entry
//         </button>
//       </div>

//       {/* Filter and Search Bar */}
//       <div className="card shadow-sm border-0 mb-4 p-3 bg-white rounded-3">
//         <div className="row g-3 align-items-center">
//           {/* Search bar */}
//           <div className="col-md-4">
//             <div className="input-group">
//               <span className="input-group-text bg-light border-0"><FaSearch className="text-muted" /></span>
//               <input
//                 type="text"
//                 className="form-control bg-light border-0"
//                 placeholder="Search by title..."
//                 value={search}
//                 onChange={handleSearchChange}
//               />
//             </div>
//           </div>

//           {/* Mood filter buttons */}
//           <div className="col-md-6 d-flex align-items-center gap-2 flex-wrap">
//             <span className="text-secondary fw-semibold small me-2">Mood:</span>
//             <button 
//               className={`btn btn-sm rounded-pill px-3 ${moodFilter === "" ? "btn-dark" : "btn-light"}`}
//               onClick={() => handleMoodFilter("")}
//             >
//               All
//             </button>
//             {MOODS.map(m => (
//               <button
//                 key={m.value}
//                 className={`btn btn-sm rounded-pill px-3 d-flex align-items-center gap-1 ${moodFilter === m.value ? "btn-primary text-white" : "btn-light"}`}
//                 onClick={() => handleMoodFilter(m.value)}
//               >
//                 {m.icon}
//                 {m.label}
//               </button>
//             ))}
//           </div>

//           {/* Favorites Only filter */}
//           <div className="col-md-2 text-md-end">
//             <button
//               className={`btn btn-sm rounded-pill px-3 w-100 ${favoritesOnly ? "btn-danger text-white" : "btn-outline-danger"}`}
//               onClick={() => setFavoritesOnly(!favoritesOnly)}
//             >
//               <FaHeart className="me-1" /> Favorites
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Main Journal cards grid */}
//       {loading ? (
//         <div className="text-center my-5 py-5">
//           <div className="spinner-border text-primary" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//           <p className="mt-3 text-secondary">Gathering your thoughts...</p>
//         </div>
//       ) : journals.length === 0 ? (
//         <div className="card shadow-sm border-0 py-5 text-center bg-white rounded-3">
//           <div className="card-body">
//             <div className="display-4 text-muted mb-3">📝</div>
//             <h4>No journals found</h4>
//             <p className="text-secondary">Try adjusting your filters or add your first daily entry!</p>
//             <button className="btn btn-primary rounded-pill mt-2" onClick={openCreateModal}>Create Entry</button>
//           </div>
//         </div>
//       ) : (
//         <div className="row g-4">
//           {journals.map((journal) => {
//             const moodObj = MOODS.find(m => m.value === journal.mood) || MOODS[1];
//             return (
//               <div className="col-md-6 col-lg-4" key={journal._id}>
//                 <div className="card h-100 border-0 shadow-sm rounded-3 hover-shadow-lg transition-all overflow-hidden position-relative">
//                   {/* Heart Icon top right */}
//                   <button 
//                     className="btn btn-link position-absolute top-0 end-0 p-3 text-danger z-3"
//                     onClick={() => toggleFavorite(journal._id, journal.favorite)}
//                   >
//                     {journal.favorite ? <FaHeart size={20} /> : <FaRegHeart size={20} className="text-white bg-dark bg-opacity-25 rounded-circle p-1" style={{ width: 28, height: 28 }} />}
//                   </button>

//                   {/* Card Header Image */}
//                   {journal.image ? (
//                     <div style={{ height: "180px", overflow: "hidden" }}>
//                       <img src={journal.image} alt={journal.title} className="w-100 h-100 object-fit-cover" />
//                     </div>
//                   ) : (
//                     <div className="d-flex align-items-center justify-content-center bg-light text-muted" style={{ height: "180px" }}>
//                       <div className="text-center">
//                         <span className="display-6">{moodObj.icon}</span>
//                         <div className="small mt-1 text-uppercase fw-bold text-secondary">{journal.mood}</div>
//                       </div>
//                     </div>
//                   )}

//                   {/* Card Body */}
//                   <div className="card-body p-4 d-flex flex-column">
//                     <div className="d-flex justify-content-between align-items-center mb-2">
//                       <span className="badge rounded-pill d-flex align-items-center gap-1 border" style={{ backgroundColor: `${moodObj.color}15`, color: moodObj.color, borderColor: `${moodObj.color}40` }}>
//                         {moodObj.icon}
//                         {moodObj.label}
//                       </span>
//                       <span className="text-muted small d-flex align-items-center gap-1">
//                         <FaCalendarAlt size={12} />
//                         {new Date(journal.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
//                       </span>
//                     </div>

//                     <h5 className="card-title fw-bold text-dark-emphasis mb-2">{journal.title}</h5>
//                     <p className="card-text text-secondary mb-3 text-truncate-3 flex-grow-1" style={{ display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", minHeight: "60px" }}>
//                       {journal.description}
//                     </p>

//                     {journal.tags && journal.tags.length > 0 && (
//                       <div className="mb-3 d-flex flex-wrap gap-1">
//                         {journal.tags.map((tag, idx) => (
//                           <span key={idx} className="badge bg-light text-secondary border border-light-subtle rounded-pill">#{tag}</span>
//                         ))}
//                       </div>
//                     )}

//                     {/* Action buttons footer */}
//                     <div className="d-flex justify-content-between align-items-center pt-3 border-top mt-auto">
//                       <div className="d-flex gap-2">
//                         <button className="btn btn-sm btn-outline-secondary rounded-pill d-flex align-items-center gap-1" onClick={() => openEditModal(journal)}>
//                           <FaEdit size={12} /> Edit
//                         </button>
//                         <button className="btn btn-sm btn-outline-danger rounded-pill d-flex align-items-center gap-1" onClick={() => openDeleteConfirm(journal._id)}>
//                           <FaTrash size={12} /> Delete
//                         </button>
//                       </div>
                      
//                       <button className="btn btn-sm btn-outline-primary rounded-pill d-flex align-items-center gap-1" onClick={() => exportPDF(journal)}>
//                         <FaFilePdf size={12} /> PDF
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {/* Pagination component */}
//       {totalPages > 1 && (
//         <nav className="d-flex justify-content-center mt-5">
//           <ul className="pagination shadow-sm rounded-pill overflow-hidden">
//             <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
//               <button className="page-link border-0 px-4 py-2 text-primary" onClick={() => setPage(page - 1)}>
//                 Previous
//               </button>
//             </li>
//             {[...Array(totalPages)].map((_, index) => (
//               <li className={`page-item ${page === index + 1 ? "active" : ""}`} key={index}>
//                 <button 
//                   className={`page-link border-0 px-4 py-2 ${page === index + 1 ? "bg-primary text-white" : "text-primary bg-white"}`}
//                   onClick={() => setPage(index + 1)}
//                 >
//                   {index + 1}
//                 </button>
//               </li>
//             ))}
//             <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
//               <button className="page-link border-0 px-4 py-2 text-primary" onClick={() => setPage(page + 1)}>
//                 Next
//               </button>
//             </li>
//           </ul>
//         </nav>
//       )}

//       {/* ADD/EDIT MODAL */}
//       {showModal && (
//         <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
//           <div className="modal-dialog modal-dialog-centered modal-lg">
//             <div className="modal-content border-0 shadow-lg rounded-3">
//               <div className="modal-header border-0 pb-0">
//                 <h5 className="modal-title fw-bold text-dark-emphasis">{isEditMode ? "Edit Journal Entry" : "Create New Journal Entry"}</h5>
//                 <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
//               </div>
//               <form onSubmit={handleFormSubmit}>
//                 <div className="modal-body py-4">
//                   <div className="row g-3">
//                     {/* Title */}
//                     <div className="col-12">
//                       <label className="form-label fw-semibold text-secondary">Title</label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         placeholder="Give your memory a title..."
//                         value={formData.title}
//                         onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//                         required
//                       />
//                     </div>

//                     {/* Mood & Image grid */}
//                     <div className="col-md-6">
//                       <label className="form-label fw-semibold text-secondary">How are you feeling?</label>
//                       <select
//                         className="form-select text-capitalize"
//                         value={formData.mood}
//                         onChange={(e) => setFormData({ ...formData, mood: e.target.value })}
//                       >
//                         {MOODS.map(m => (
//                           <option key={m.value} value={m.value}>{m.label}</option>
//                         ))}
//                       </select>
//                     </div>

//                     <div className="col-md-6">
//                       <label className="form-label fw-semibold text-secondary">Tags (comma separated)</label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         placeholder="e.g. travel, family, selfcare"
//                         value={formData.tags}
//                         onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
//                       />
//                     </div>

//                     {/* Description */}
//                     <div className="col-12">
//                       <label className="form-label fw-semibold text-secondary">Describe your day</label>
//                       <textarea
//                         className="form-control"
//                         rows="5"
//                         placeholder="Write something memorable..."
//                         value={formData.description}
//                         onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                         required
//                       ></textarea>
//                     </div>

//                     {/* Image Upload File Picker */}
//                     <div className="col-12">
//                       <label className="form-label fw-semibold text-secondary">Attach Image Preview</label>
//                       <input
//                         type="file"
//                         className="form-control"
//                         accept="image/*"
//                         onChange={handleImageChange}
//                       />
                      
//                       {/* Image Upload Preview section */}
//                       {formData.image && (
//                         <div className="position-relative d-inline-block mt-3 border rounded overflow-hidden shadow-sm" style={{ maxWidth: "100%", maxHeight: "250px" }}>
//                           <img src={formData.image} alt="Preview" style={{ maxWidth: "100%", maxHeight: "240px", objectFit: "contain" }} />
//                           <button 
//                             type="button" 
//                             className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2 rounded-circle"
//                             onClick={() => setFormData({ ...formData, image: "" })}
//                             style={{ width: 30, height: 30, padding: 0 }}
//                           >
//                             ×
//                           </button>
//                         </div>
//                       )}
//                     </div>

//                     {/* Favorite flag */}
//                     <div className="col-12">
//                       <div className="form-check form-switch mt-2">
//                         <input
//                           className="form-check-input"
//                           type="checkbox"
//                           id="favoriteSwitch"
//                           checked={formData.favorite}
//                           onChange={(e) => setFormData({ ...formData, favorite: e.target.checked })}
//                         />
//                         <label className="form-check-label fw-semibold text-secondary" htmlFor="favoriteSwitch">
//                           Add to favorites ❤️
//                         </label>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="modal-footer border-0 pt-0">
//                   <button type="button" className="btn btn-light rounded-pill px-4" onClick={() => setShowModal(false)}>Cancel</button>
//                   <button type="submit" className="btn btn-primary rounded-pill px-4">{isEditMode ? "Save Changes" : "Create Entry"}</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* DELETE CONFIRMATION MODAL */}
//       {showDeleteModal && (
//         <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
//           <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: "400px" }}>
//             <div className="modal-content border-0 shadow-lg rounded-3 text-center p-4">
//               <div className="modal-body">
//                 <div className="display-4 text-danger mb-3">🗑️</div>
//                 <h4 className="fw-bold mb-2">Delete Journal Entry?</h4>
//                 <p className="text-secondary mb-4">Are you sure you want to delete this entry? This action cannot be undone.</p>
//                 <div className="d-flex justify-content-center gap-3">
//                   <button type="button" className="btn btn-light rounded-pill px-4" onClick={() => setShowDeleteModal(false)}>Cancel</button>
//                   <button type="button" className="btn btn-danger rounded-pill px-4" onClick={handleDelete}>Yes, Delete</button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </Layout>
//   );
// }

// export default Journal;

import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../../services/api";
import {
  FaSearch,
  FaHeart,
  FaRegHeart,
  FaPlus,
  FaEdit,
  FaTrash,
  FaFilePdf,
  FaCalendarAlt,
} from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import jsPDF from "jspdf";

import { MOODS } from "../components/journal/moods";
import JournalModal from "../components/journal/JournalModal";
import DeleteModal from "../components/journal/DeleteModal";

function Journal() {
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [moodFilter, setMoodFilter] = useState("");
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit] = useState(6);

  const [showModal, setShowModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    mood: "neutral",
    tags: "",
    image: "",
    favorite: false,
  });

  // ---------------- FETCH ----------------
  const fetchJournals = async () => {
    setLoading(true);
    try {
      let url = `/journals?page=${page}&limit=${limit}&search=${search}`;
      if (moodFilter) url += `&mood=${moodFilter}`;

      const res = await api.get(url);

      if (res.data.success) {
        let data = res.data.journals;

        if (favoritesOnly) {
          data = data.filter((j) => j.favorite);
        }

        setJournals(data);
        setTotalPages(res.data.totalPages);
      }
    } catch (err) {
      toast.error("Failed to load journals");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJournals();
  }, [page, search, moodFilter, favoritesOnly]);

  // ---------------- FAVORITE ----------------
  const toggleFavorite = async (id, status) => {
    try {
      const res = await api.put(`/journals/${id}`, {
        favorite: !status,
      });

      if (res.data.success) {
        toast.success("Updated ❤️");
        fetchJournals();
      }
    } catch {
      toast.error("Failed to update");
    }
  };

  // ---------------- IMAGE ----------------
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be < 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  // ---------------- MODAL ----------------
  const openCreate = () => {
    setFormData({
      title: "",
      description: "",
      mood: "neutral",
      tags: "",
      image: "",
      favorite: false,
    });
    setIsEditMode(false);
    setShowModal(true);
  };

  const openEdit = (j) => {
    setFormData({
      title: j.title,
      description: j.description,
      mood: j.mood,
      tags: j.tags?.join(", ") || "",
      image: j.image || "",
      favorite: j.favorite || false,
    });
    setCurrentId(j._id);
    setIsEditMode(true);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      tags: formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      if (isEditMode) {
        await api.put(`/journals/${currentId}`, payload);
        toast.success("Updated ✨");
      } else {
        await api.post("/journals", payload);
        toast.success("Created 📝");
      }

      setShowModal(false);
      fetchJournals();
    } catch {
      toast.error("Error saving journal");
    }
  };

  // ---------------- DELETE ----------------
  const openDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/journals/${deleteId}`);
      toast.success("Deleted 🗑️");
      setShowDeleteModal(false);
      fetchJournals();
    } catch {
      toast.error("Delete failed");
    }
  };

  // ---------------- PDF ----------------
  const exportPDF = (j) => {
    const doc = new jsPDF();

    doc.text(j.title, 20, 20);
    doc.text(j.description, 20, 40);

    doc.save(`${j.title}.pdf`);
    toast.success("PDF exported");
  };

  // ---------------- UI ----------------
  return (
    <Layout>
      <Toaster />

      {/* Header */}
      <div className="d-flex justify-content-between mb-3">
        <h2>My Journal</h2>
        <button className="btn btn-primary" onClick={openCreate}>
          <FaPlus /> Add
        </button>
      </div>

      {/* Search */}
      <input
        className="form-control mb-3"
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {/* List */}
      {loading ? (
        <p>Loading...</p>
      ) : journals.length === 0 ? (
        <p>No journals found</p>
      ) : (
        <div className="row">
          {journals.map((j) => {
            const mood = MOODS.find((m) => m.value === j.mood);

            return (
              <div className="col-md-4 mb-3" key={j._id}>
                <div className="card p-3">

                  {/* Favorite */}
                  <button
                    className="btn btn-light"
                    onClick={() => toggleFavorite(j._id, j.favorite)}
                  >
                    {j.favorite ? <FaHeart /> : <FaRegHeart />}
                  </button>

                  <h5>{j.title}</h5>
                  <p>{j.description}</p>

                  <small>
                    {mood?.icon} {mood?.label}
                  </small>

                  <div className="d-flex gap-2 mt-2">
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => openEdit(j)}
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => openDelete(j._id)}
                    >
                      <FaTrash />
                    </button>

                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => exportPDF(j)}
                    >
                      <FaFilePdf />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL */}
      <JournalModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
        isEditMode={isEditMode}
        handleImageChange={handleImageChange}
      />

      {/* DELETE MODAL */}
      <DeleteModal
        show={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
      />
    </Layout>
  );
}

export default Journal;