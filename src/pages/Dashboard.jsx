import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import "../styles/Dashboard.css";

function Dashboard() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    api.get("/api/entry/my")
      .then(res => setEntries(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">My Diary</h2>

      <div className="entry-list">
        {entries.map(entry => (
          <Link
            key={entry.id}
            to={`/entry/${entry.id}`}
            className="entry-link"
          >
            <div className="entry-item">
              <h3>{entry.title}</h3>
              <span className="entry-date">
                {new Date(entry.createdAt).toLocaleDateString()}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
