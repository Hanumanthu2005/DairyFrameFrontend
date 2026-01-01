import { useEffect, useState } from "react";
import api from "../api/axios";
import "../styles/Profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/auth/me")
      .then(res => {
        setUser(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Profile fetch failed", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="profile-loading">Loading profile...</p>;
  }

  if (!user) {
    return <p className="profile-error">Failed to load profile</p>;
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1 className="profile-title">My Profile</h1>

        <div className="profile-avatar">
          {user.fullName?.charAt(0).toUpperCase()}
        </div>

        <div className="profile-info">
          <div className="info-row">
            <span className="label">Full Name</span>
            <span className="value">{user.fullName}</span>
          </div>

          <div className="info-row">
            <span className="label">Email</span>
            <span className="value">{user.email}</span>
          </div>

          <div className="info-row">
            <span className="label">Member Since</span>
            <span className="value">
              {new Date(user.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="profile-note">
          “A diary is a mirror to the soul — keep writing.”
        </div>
      </div>
    </div>
  );
}

export default Profile;
