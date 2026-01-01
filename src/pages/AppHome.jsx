import { Outlet, Link, useNavigate } from "react-router-dom";
import "../styles/AppHome.css";

function AppHome() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">DailyFrame</h2>

        <nav className="menu">
          <Link to="/app/dashboard">Dashboard</Link>
          <Link to="/app/profile">Profile</Link>
        </nav>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

export default AppHome;
