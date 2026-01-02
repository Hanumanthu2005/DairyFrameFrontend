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
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="loading">Loading entry...</p>;
  }

  if (!entry) {
    return <p className="error">Entry not found</p>;
  }

  return (
    <div className="diary-wrapper">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="diary-book">
        {/* LEFT PAGE */}
        <div className="diary-page left-page">
          <h1 className="entry-title">{entry.title}</h1>
          <p className="entry-date">
            {new Date(entry.createdAt).toLocaleString()}
          </p>

          <div className="entry-content">
            {entry.content}
          </div>
        </div>

        {/* RIGHT PAGE */}
        <div className="diary-page right-page">
          {entry.mediaList && entry.mediaList.length > 0 ? (
            <div className="image-stack">
              {entry.mediaList.map((media, index) => (
                <img
                  key={media.id}
                  src={media.fileUrl}
                  alt="Diary memory"
                  className={`photo tilt-${index % 3}`}
                />
              ))}
            </div>
          ) : (
            <p className="no-images">
              No memories captured here…
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ViewEntry;
