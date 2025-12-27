import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "../styles/ViewEntry.css";

function ViewEntry() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [entry, setEntry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/api/entry/${id}`)
      .then(res => {
        setEntry(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="loading">Loading entry...</p>;
  }

  if (!entry) {
    return <p className="error">Entry not found</p>;
  }

  return (
    <div className="view-entry">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h1 className="entry-title">{entry.title}</h1>

      <p className="entry-date">
        {new Date(entry.createdAt).toLocaleString()}
      </p>

      <div className="entry-content">
        {entry.content}
      </div>

      {entry.mediaList && entry.mediaList.length > 0 && (
        <div className="entry-media">
          {entry.mediaList.map(media => (
            <img
              key={media.id}
              src={media.fileUrl}
              alt="Entry media"
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewEntry;
