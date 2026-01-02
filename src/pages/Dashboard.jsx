import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "../styles/Dashboard.css";

function Dashboard() {
  const [entries, setEntries] = useState([]);
  const [allEntries, setAllEntries] = useState([]);
  const [activeMenu, setActiveMenu] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const res = await api.get("/api/entry/my");
      setEntries(res.data);
      setAllEntries(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDateFilter = (date) => {
    setSelectedDate(date);

    if (!date) {
      setEntries(allEntries);
      return;
    }

    const filtered = allEntries.filter(entry => {
      const entryDate = new Date(entry.createdAt)
        .toISOString()
        .split("T")[0];
      return entryDate === date;
    });

    setEntries(filtered);
  };

  const deleteEntry = async (id) => {
    if (!window.confirm("Are you sure you want to delete this entry?")) return;
    await api.delete(`/api/entry/${id}`);
    const updated = entries.filter(e => e.id !== id);
    setEntries(updated);
    setAllEntries(updated);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2 className="dashboard-title">My Diary</h2>

        <div className="dashboard-actions">
          <input
            type="date"
            className="date-filter"
            value={selectedDate}
            onChange={(e) => handleDateFilter(e.target.value)}
          />

          <button
            className="create-entry-btn"
            onClick={() => navigate("/app/entry/create")}
          >
            + New Entry
          </button>
        </div>
      </div>

      <div className="entry-list">
        {[...entries].reverse().map(entry => (
          <div key={entry.id} className="entry-card">
            <Link to={`/app/entry/${entry.id}`} className="entry-link">
              <h3 className="entry-title">{entry.title}</h3>
              <span className="entry-date">
                {new Date(entry.createdAt).toLocaleDateString()}
              </span>
            </Link>

            <div className="menu-container">
              <button
                className="menu-btn"
                onClick={() =>
                  setActiveMenu(activeMenu === entry.id ? null : entry.id)
                }
              >
                ⋮
              </button>

              {activeMenu === entry.id && (
                <div className="menu-dropdown">
                  <button
                    onClick={() =>
                      navigate(`/app/entry/update/${entry.id}`)
                    }
                  >
                    Edit
                  </button>
                  <button
                    className="danger"
                    onClick={() => deleteEntry(entry.id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {entries.length === 0 && (
          <p className="empty-text">
            No entries found for the selected date.
          </p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
