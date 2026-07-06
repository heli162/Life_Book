import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import api from "../../services/api";
import { FaBook, FaBullseye, FaCheckCircle, FaSmile, FaArrowRight, FaUser } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

function Dashboard() {
  const [stats, setStats] = useState({
    totalJournals: 0,
    totalGoals: 0,
    completedGoals: 0,
    totalHabits: 0,
    totalMoods: 0,
    latestJournal: null,
    latestMood: null
  });
  const [loading, setLoading] = useState(false);

  const fetchDashboardStats = async () => {
    setLoading(true);
    try {
      const res = await api.get("/dashboard");
      if (res.data.success) {
        setStats(res.data.dashboard);
      }
    } catch (err) {
      toast.error("Failed to load dashboard metrics");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  return (
    <Layout>
      <Toaster position="top-right" />
      <div className="mb-4">
        <h1 className="h2 mb-1 fw-bold text-dark-emphasis">Welcome to LifeBook 👋</h1>
        <p className="text-secondary">Here's a quick overview of your personal growth tracker</p>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : (
        <>
          <div className="row g-4 mb-5">
            {/* Journals Card */}
            <div className="col-md-6 col-lg-3">
              <Link to="/journal" className="text-decoration-none text-dark">
                <div className="card shadow-sm border-0 p-4 hover-shadow transition-all bg-white h-100" style={{ cursor: "pointer" }}>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="text-muted fw-bold small text-uppercase">Journals</span>
                    <div className="rounded-circle p-2 bg-primary bg-opacity-10 text-primary">
                      <FaBook size={18} />
                    </div>
                  </div>
                  <h2 className="fw-bold mb-0 text-dark-emphasis">{stats.totalJournals}</h2>
                  <small className="text-primary mt-3 d-flex align-items-center gap-1">
                    Manage Journal <FaArrowRight size={10} />
                  </small>
                </div>
              </Link>
            </div>

            {/* Goals Card */}
            <div className="col-md-6 col-lg-3">
              <Link to="/goals" className="text-decoration-none text-dark">
                <div className="card shadow-sm border-0 p-4 hover-shadow transition-all bg-white h-100" style={{ cursor: "pointer" }}>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="text-muted fw-bold small text-uppercase">Goals</span>
                    <div className="rounded-circle p-2 bg-success bg-opacity-10 text-success">
                      <FaBullseye size={18} />
                    </div>
                  </div>
                  <h2 className="fw-bold mb-0 text-dark-emphasis">{stats.totalGoals}</h2>
                  <small className="text-success mt-3 d-flex align-items-center gap-1">
                    Track Milestones <FaArrowRight size={10} />
                  </small>
                </div>
              </Link>
            </div>

            {/* Habits Card */}
            <div className="col-md-6 col-lg-3">
              <Link to="/habits" className="text-decoration-none text-dark">
                <div className="card shadow-sm border-0 p-4 hover-shadow transition-all bg-white h-100" style={{ cursor: "pointer" }}>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="text-muted fw-bold small text-uppercase">Habits</span>
                    <div className="rounded-circle p-2 bg-warning bg-opacity-10 text-warning-emphasis">
                      <FaCheckCircle size={18} />
                    </div>
                  </div>
                  <h2 className="fw-bold mb-0 text-dark-emphasis">{stats.totalHabits}</h2>
                  <small className="text-warning mt-3 d-flex align-items-center gap-1">
                    Maintain Streaks <FaArrowRight size={10} />
                  </small>
                </div>
              </Link>
            </div>

            {/* Mood Card */}
            <div className="col-md-6 col-lg-3">
              <Link to="/mood" className="text-decoration-none text-dark">
                <div className="card shadow-sm border-0 p-4 hover-shadow transition-all bg-white h-100" style={{ cursor: "pointer" }}>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="text-muted fw-bold small text-uppercase">Mood Logs</span>
                    <div className="rounded-circle p-2 bg-info bg-opacity-10 text-info">
                      <FaSmile size={18} />
                    </div>
                  </div>
                  <h2 className="fw-bold mb-0 text-dark-emphasis">{stats.totalMoods}</h2>
                  <small className="text-info mt-3 d-flex align-items-center gap-1">
                    Check-in Mood <FaArrowRight size={10} />
                  </small>
                </div>
              </Link>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-8">
              <div className="card border-0 shadow-sm p-4 bg-white rounded-3 h-100">
                <h5 className="fw-bold text-dark-emphasis mb-4">Latest Journal Entry</h5>
                {stats.latestJournal ? (
                  <div className="d-flex flex-column h-100 justify-content-between">
                    <div>
                      {stats.latestJournal.image && (
                        <div className="mb-3 rounded overflow-hidden" style={{ maxHeight: "200px" }}>
                          <img src={stats.latestJournal.image} alt={stats.latestJournal.title} className="w-100 object-fit-cover" style={{ maxHeight: "200px" }} />
                        </div>
                      )}
                      <h4 className="fw-bold text-dark-emphasis">{stats.latestJournal.title}</h4>
                      <p className="text-secondary">{stats.latestJournal.description}</p>
                    </div>
                    <div className="mt-4 pt-3 border-top d-flex justify-content-between align-items-center">
                      <span className="text-muted small">Logged on: {new Date(stats.latestJournal.createdAt).toLocaleDateString()}</span>
                      <Link to="/journal" className="btn btn-sm btn-primary rounded-pill px-3">View All Journals</Link>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-5">
                    <p className="text-secondary">You haven't created any journal entries yet.</p>
                    <Link to="/journal" className="btn btn-sm btn-primary rounded-pill px-3 mt-2">Write First Entry</Link>
                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card border-0 shadow-sm p-4 bg-white rounded-3 h-100">
                <h5 className="fw-bold text-dark-emphasis mb-4">Latest Mood Log</h5>
                {stats.latestMood ? (
                  <div className="text-center py-3">
                    <span className="display-3 text-capitalize mb-2 d-inline-block">
                      {stats.latestMood.mood === "happy" ? "😊" : 
                       stats.latestMood.mood === "neutral" ? "😐" : 
                       stats.latestMood.mood === "excited" ? "🤩" : 
                       stats.latestMood.mood === "angry" ? "😡" : "😢"}
                    </span>
                    <h5 className="fw-bold text-capitalize text-dark-emphasis">{stats.latestMood.mood}</h5>
                    {stats.latestMood.note && stats.latestMood.note.length > 0 && (
                      <p className="text-secondary small italic mt-2">"{stats.latestMood.note.join(", ")}"</p>
                    )}
                    <div className="mt-4 pt-3 border-top">
                      <Link to="/mood" className="btn btn-sm btn-outline-info rounded-pill px-3">Update Mood</Link>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-secondary">No mood logged today.</p>
                    <Link to="/mood" className="btn btn-sm btn-outline-info rounded-pill px-3 mt-2">Log Current Mood</Link>
                  </div>
                )}

                <div className="mt-4 pt-4 border-top text-center">
                  <Link to="/profile" className="btn btn-outline-secondary btn-sm rounded-pill w-100 d-flex align-items-center justify-content-center gap-2">
                    <FaUser /> Manage Profile Settings
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}

export default Dashboard;

