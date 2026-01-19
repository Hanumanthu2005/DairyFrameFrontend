import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import "../styles/CollectionEntries.css";

function CollectionEntries() {
  const { collectionId } = useParams();
  const navigate = useNavigate();

  const [collectionName, setCollectionName] = useState("");
  const [entries, setEntries] = useState([]);
  const [activeMenu, setActiveMenu] = useState(null);

  useEffect(() => {
    fetchCollection();
  }, [collectionId]);

  const fetchCollection = async () => {
    try {
      const res = await api.get(`/api/collections/${collectionId}`);
      setCollectionName(res.data.name);
      setEntries(res.data.entries || []);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteEntry = async (id) => {
    if (!window.confirm("Are you sure you want to delete this entry?")) return;
    await api.delete(`/api/entry/${id}`);
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  return (
    <div className="collection-page">
      {/* Header */}
      <div className="collection-header">
        <h2 className="collection-title">{collectionName}</h2>

        <button
          className="back-btn"
          onClick={() => navigate("/app/dashboard")}
        >
          ← Back to Diary
        </button>
      </div>

      {/* Entries */}
      <div className="collection-entry-list">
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
            No entries in this collection yet.
          </p>
        )}
      </div>
    </div>
  );
}

export default CollectionEntries;
