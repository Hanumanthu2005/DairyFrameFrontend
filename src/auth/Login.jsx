import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";
import "../styles/Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const loginHandler = async () => {
    const res = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h1 className="login-heading">Log in</h1>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="forgot-password">Forgot password?</div>

        <button className="login-btn" onClick={loginHandler}>
          Log in →
        </button>

        <p className="signup-text">
          Don’t have an account? <a href="/signup"><span>Sign up now!</span></a>
        </p>
      </div>
    </div>
  );
}

export default Login;
