import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./MyProfile.css";

export default function MyProfile() {
  const navigate = useNavigate();
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const [profile, setProfile] = useState({
    name: "",
    email: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        toast.error("Session expired. Please login again.");
        navigate("/");
        return;
      }

      try {
        const res = await fetch(`${BASE_URL}/admin/auth/profile`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to load profile");
        }

        setProfile({
          name: data.data.name || "",
          email: data.data.email || "",
        });
      } catch (err) {
        toast.error(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate, BASE_URL]);

  if (loading) {
    return (
      <div className="login-wrapper">
        <div className="login-card">
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1 className="crm-logo">CRM</h1>

        <h2 className="login-heading">My Profile</h2>
        <p className="login-subtext">
          View your account information
        </p>

        <div className="form-group">
          <label>Name</label>
          <input value={profile.name} disabled />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input value={profile.email} disabled />
        </div>

        <button
          className="login-btn"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
