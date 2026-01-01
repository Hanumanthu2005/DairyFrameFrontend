import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Signup.css";

function Signup() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await api.post("/auth/signup", form);
      navigate("/login");
    } catch (err) {
      alert("Signup failed. Please try again.");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-box">
        <h1 className="signup-heading">Create Your Diary</h1>
        <p className="signup-subtitle">
          Begin a timeless journey of writing.
        </p>

        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Your name"
            onChange={(e) =>
              setForm({ ...form, fullName: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Create a strong password"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
        </div>

        <button className="signup-btn" onClick={handleSignup}>
          Start Writing →
        </button>

        <p className="signin-text">
          Already have an account?{" "}
          <Link to="/login">
            <span>Log in</span>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
