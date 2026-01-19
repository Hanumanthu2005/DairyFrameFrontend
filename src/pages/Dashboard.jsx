import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "../styles/Dashboard.css";

function Dashboard() {
  const [entries, setEntries] = useState([]);
  const [allEntries, setAllEntries] = useState([]);
  const [collections, setCollections] = useState([]);
  const [showCollections, setShowCollections] = useState(false);

  const [activeMenu, setActiveMenu] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchEntries();
    fetchCollections();
  }, []);

  /* Fetch all entries */
  const fetchEntries = async () => {
    try {
      const res = await api.get("/api/entry/my");
      setEntries(res.data);
      setAllEntries(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  /* Fetch collections for dropdown */
  const fetchCollections = async () => {
    try {
      const res = await api.get("/api/collections");
      setCollections(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  /* Filters */
  const applyFilters = (date, query) => {
    let filtered = allEntries;

    if (date) {
      filtered = filtered.filter(e =>
        new Date(e.createdAt).toISOString().split("T")[0] === date
      );
    }

    if (query) {
      filtered = filtered.filter(e =>
        e.title.toLowerCase().includes(query.toLowerCase())
      );
    }

    setEntries(filtered);
  };

  const handleDateFilter = (date) => {
    setSelectedDate(date);
    applyFilters(date, searchQuery);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    applyFilters(selectedDate, query);
  };

  /* Delete entry */
  const deleteEntry = async (id) => {
    if (!window.confirm("Delete this entry?")) return;

    await api.delete(`/api/entry/${id}`);

    const updated = allEntries.filter(e => e.id !== id);
    setAllEntries(updated);
    applyFilters(selectedDate, searchQuery);
  };

  return (
    <div className="dashboard">
      {/* HEADER */}
      <div className="dashboard-header">
        <h2 className="dashboard-title">My Diary</h2>

        <div className="dashboard-actions">
          <input
            type="text"
            className="search-input"
            placeholder="Search entries..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />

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

      {/* COLLECTION DROPDOWN */}
      <div className="collections-dropdown">
        <button
          className="collections-toggle"
          onClick={() => setShowCollections(prev => !prev)}
        >
          Collections {showCollections ? "▴" : "▾"}
        </button>

        {showCollections && (
          <div className="collections-list">
            {collections.map(c => (
              <button
                key={c.id}
                className="collection-item"
                onClick={() => navigate(`/app/collections/${c.id}`)}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ENTRY LIST */}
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
          <p className="empty-text">No entries found.</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
