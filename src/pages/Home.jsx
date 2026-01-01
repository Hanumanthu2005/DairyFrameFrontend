import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-wrapper">
      {/* Top Navigation */}
      <header className="home-header">
        <div className="brand">
          <div className="logo-circle">DF</div>
          <span className="brand-name">DailyFrame</span>
        </div>

        <nav className="nav-actions">
          <Link to="/login" className="nav-link">
            Login
          </Link>
          <Link to="/signup" className="nav-btn">
            Sign Up
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="home-main">
        <h1 className="headline">Your Personal Daily Book</h1>
        <h2 className="sub-headline">
          Write. Reflect. Preserve memories.
        </h2>

        <p className="description">
          A warm and private space inspired by classic diary books —
          where your thoughts stay timeless, safe, and beautifully written.
        </p>

        <Link to="/signup" className="cta-btn">
          Start Writing
        </Link>
      </main>
    </div>
  );
}

export default Home;
