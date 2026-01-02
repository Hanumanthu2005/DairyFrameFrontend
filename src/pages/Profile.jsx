import { useEffect, useState } from "react";
import api from "../api/axios";
import "../styles/Profile.css";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Password change states
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState("");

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

  const handlePasswordChange = async () => {
    setPasswordMsg("");

    if (!oldPassword || !newPassword || !confirmPassword) {
      setPasswordMsg("All fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMsg("New password and confirm password do not match");
      return;
    }

    try {
      await api.post("/auth/changePassword", {
        oldPassword,
        newPassword
      });

      setPasswordMsg("Password updated successfully");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setShowPasswordForm(false);
    } catch (err) {
      setPasswordMsg(
        err.response?.data || "Password change failed"
      );
    }
  };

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

        <button
          className="change-password-btn"
          onClick={() => setShowPasswordForm(!showPasswordForm)}
        >
          {showPasswordForm ? "Cancel" : "Change Password"}
        </button>

        {showPasswordForm && (
          <div className="password-section">
            <input
              type="password"
              placeholder="Current Password"
              value={oldPassword}
              onChange={e => setOldPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
            />

            <button
              className="save-password-btn"
              onClick={handlePasswordChange}
            >
              Update Password
            </button>

            {passwordMsg && (
              <p className="password-msg">{passwordMsg}</p>
            )}
          </div>
        )}

        <div className="profile-note">
          “A diary is a mirror to the soul — keep writing.”
        </div>
      </div>
    </div>
  );
}

export default Profile;
