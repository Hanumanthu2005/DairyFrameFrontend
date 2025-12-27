import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import "../styles/Signup.css";

function Signup() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleSignup = async () => {
    await api.post("/auth/signup", form);
    navigate("/");
  };

  return (
    <div className="signup-page">
      <div className="signup-box">
        <h1 className="signup-heading">Sign up</h1>
        <p className="signup-subtitle">create your account</p>

        <div className="form-group">
          <label>Full name</label>
          <input
            type="text"
            placeholder="Enter your name"
            onChange={(e) =>
              setForm({ ...form, fullName: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
        </div>

        <button className="signup-btn" onClick={handleSignup}>
          Sign up →
        </button>

        <p className="signin-text">
          Already have an account? <span>Log in</span>
        </p>
      </div>
    </div>
  );
}

export default Signup;
