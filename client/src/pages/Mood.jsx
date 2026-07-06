
import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../../services/api";
import toast, { Toaster } from "react-hot-toast";

import MoodHeader from "../components/mood/MoodHeader";
import MoodSelector from "../components/mood/MoodSelector";
import LoadingSpinner from "../components/mood/LoadingSpinner";
import EmptyMood from "../components/mood/EmptyMood";
import MoodList from "../components/mood/MoodList";
import MoodModal from "../components/mood/MoodModal";
import { MOODS } from "../components/mood/moods";

function Mood() {
  const [moodLogs, setMoodLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    mood: "neutral",
    note: "",
  });

  // Fetch Mood Logs
  const fetchMoodLogs = async () => {
    setLoading(true);

    try {
      const res = await api.get("/mood");

      if (res.data.success) {
        setMoodLogs(res.data.moods);
      }
    } catch (err) {
      toast.error("Failed to load mood logs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMoodLogs();
  }, []);

  // Add Mood
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/mood", {
        mood: formData.mood,
        note: formData.note ? [formData.note] : [],
      });

      if (res.data.success) {
        toast.success("Mood logged successfully! 😊");

        setShowModal(false);

        setFormData({
          mood: "neutral",
          note: "",
        });

        fetchMoodLogs();
      }
    } catch (err) {
      toast.error("Failed to log mood");
    }
  };

  // Delete Mood
  const handleDeleteMood = async (id) => {
    try {
      const res = await api.delete(`/mood/${id}`);

      if (res.data.success) {
        toast.success("Mood deleted 🗑️");
        fetchMoodLogs();
      }
    } catch (err) {
      toast.error("Failed to delete mood");
    }
  };

  return (
    <Layout>
      <Toaster position="top-right" />

      <MoodHeader onAdd={() => setShowModal(true)} />

      <MoodSelector
        MOODS={MOODS}
        formData={formData}
        setFormData={setFormData}
        setShowModal={setShowModal}
      />

      {loading ? (
        <LoadingSpinner />
      ) : moodLogs.length === 0 ? (
        <EmptyMood onCreate={() => setShowModal(true)} />
      ) : (
        <MoodList
          moodLogs={moodLogs}
          MOODS={MOODS}
          onDelete={handleDeleteMood}
        />
      )}

      <MoodModal
        showModal={showModal}
        setShowModal={setShowModal}
        formData={formData}
        setFormData={setFormData}
        handleFormSubmit={handleFormSubmit}
        MOODS={MOODS}
      />
    </Layout>
  );
}

export default Mood;

