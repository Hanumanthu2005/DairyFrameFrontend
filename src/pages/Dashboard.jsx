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

  // 🔹 NEW
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  // 🔹 Load both resources together
  const loadData = async () => {
    try {
      setLoading(true);

      const [entriesRes, collectionsRes] = await Promise.all([
        api.get("/api/entry/my"),
        api.get("/api/collections"),
      ]);

      setEntries(entriesRes.data);
      setAllEntries(entriesRes.data);
      setCollections(collectionsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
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
            disabled={loading}
          />

          <input
            type="date"
            className="date-filter"
            value={selectedDate}
            onChange={(e) => handleDateFilter(e.target.value)}
            disabled={loading}
          />

          <button
            className="create-entry-btn"
            onClick={() => navigate("/app/entry/create")}
            disabled={loading}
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
          disabled={loading}
        >
          Collections {showCollections ? "▴" : "▾"}
        </button>

        {showCollections && !loading && (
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

        {/* 🔹 SKELETON LOADER */}
        {loading &&
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="entry-card skeleton">
              <div className="skeleton-title"></div>
              <div className="skeleton-date"></div>
            </div>
          ))}

        {/* REAL DATA */}
        {!loading &&
          [...entries].reverse().map(entry => (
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

        {!loading && entries.length === 0 && (
          <p className="empty-text">No entries found.</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
