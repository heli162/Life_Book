
import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../../services/api";
import toast, { Toaster } from "react-hot-toast";

import GoalHeader from "../components/goals/GoalHeader";
import LoadingSpinner from "../components/goals/LoadingSpinner";
import EmptyGoals from "../components/goals/EmptyGoals";
import GoalsList from "../components/goals/GoalsList";
import GoalModal from "../components/goals/GoalModal";

function Goals() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    targetDate: "",
    priority: "Medium",
  });

  const fetchGoals = async () => {
    setLoading(true);

    try {
      const res = await api.get("/goals");

      if (res.data.success) {
        setGoals(res.data.goals);
      }
    } catch (err) {
      toast.error("Failed to load goals");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/goals", formData);

      if (res.data.success) {
        toast.success("Goal added successfully!");

        setShowModal(false);

        setFormData({
          title: "",
          description: "",
          targetDate: "",
          priority: "Medium",
        });

        fetchGoals();
      }
    } catch (err) {
      toast.error("Failed to create goal");
    }
  };

  const handleCompleteGoal = async (id) => {
    try {
      const res = await api.patch(`/goals/${id}/complete`);

      if (res.data.success) {
        toast.success("Goal completed!");

        fetchGoals();
      }
    } catch (err) {
      toast.error("Failed to update goal");
    }
  };

  const handleDeleteGoal = async (id) => {
    try {
      const res = await api.delete(`/goals/${id}`);

      if (res.data.success) {
        toast.success("Goal deleted");

        fetchGoals();
      }
    } catch (err) {
      toast.error("Failed to delete goal");
    }
  };

  return (
    <Layout>
      <Toaster />

      <GoalHeader onAdd={() => setShowModal(true)} />

      {loading ? (
        <LoadingSpinner />
      ) : goals.length === 0 ? (
        <EmptyGoals onCreate={() => setShowModal(true)} />
      ) : (
        <GoalsList
          goals={goals}
          onComplete={handleCompleteGoal}
          onDelete={handleDeleteGoal}
        />
      )}

      <GoalModal
        showModal={showModal}
        setShowModal={setShowModal}
        formData={formData}
        setFormData={setFormData}
        handleFormSubmit={handleFormSubmit}
      />
    </Layout>
  );
}

export default Goals;