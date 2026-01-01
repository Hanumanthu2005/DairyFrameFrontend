import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";
import "../styles/Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const loginHandler = async () => {
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/app/dashboard");
    } catch (err) {
      alert("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h1 className="login-heading">Welcome Back</h1>
        <p className="login-subtext">
          Open your diary and continue where you left off.
        </p>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="forgot-password">Forgot password?</div>

        <button className="login-btn" onClick={loginHandler}>
          Open Diary →
        </button>

        <p className="signup-text">
          Don’t have an account?{" "}
          <Link to="/signup">
            <span>Start writing today</span>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
