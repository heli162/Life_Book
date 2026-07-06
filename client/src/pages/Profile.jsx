
import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import api from "../../services/api";
import { useDispatch } from "react-redux";
import { loginSuccess, logout } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

import ProfileHeader from "../components/profile/ProfileHeader";
import LoadingSpinner from "../components/profile/LoadingSpinner";
import ProfileCard from "../components/profile/ProfileCard";
import ProfileForm from "../components/profile/ProfileForm";

function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    role: "",
    profilImage: "",
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Fetch Profile
  const fetchProfile = async () => {
    setLoading(true);

    try {
      const res = await api.get("/user/profile");

      if (res.data.success) {
        setProfile({
          name: res.data.user.name || "",
          email: res.data.user.email || "",
          role: res.data.user.role || "",
          profilImage: res.data.user.profilImage || "",
        });

        dispatch(
          loginSuccess({
            user: res.data.user,
            token: localStorage.getItem("token"),
          })
        );
      }
    } catch (err) {
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Change Image
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2MB");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfile((prev) => ({
        ...prev,
        profilImage: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  // Update Profile
  const handleUpdate = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      const res = await api.put("/user/profile", {
        name: profile.name,
        profilImage: profile.profilImage,
      });

      if (res.data.success) {
        toast.success("Profile updated successfully!");

        dispatch(
          loginSuccess({
            user: res.data.user,
            token: localStorage.getItem("token"),
          })
        );

        fetchProfile();
      }
    } catch (err) {
      toast.error("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  // Logout
  const handleLogout = () => {
    dispatch(logout());

    localStorage.removeItem("token");

    toast.success("Logged out");

    navigate("/");
  };

  return (
    <Layout>
      <Toaster position="top-right" />

      <ProfileHeader />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="row g-4">
          <div className="col-lg-4">
            <ProfileCard
              profile={profile}
              handleImageChange={handleImageChange}
              handleLogout={handleLogout}
            />
          </div>

          <div className="col-lg-8">
            <ProfileForm
              profile={profile}
              setProfile={setProfile}
              handleUpdate={handleUpdate}
              saving={saving}
            />
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Profile;