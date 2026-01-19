import { useEffect, useState } from "react";
import axios from "axios";
import api from "../api/axios";
import "../styles/CreateEntry.css";
import { useNavigate, useParams } from "react-router-dom";

const CLOUD_NAME = "dzoenaix1";
const UPLOAD_PRESET = "diary_upload";

const Create = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [collections, setCollections] = useState([]);
  const [selectedCollectionId, setSelectedCollectionId] = useState("");
  const [newCollectionName, setNewCollectionName] = useState("");

  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [existingImages, setExistingImages] = useState([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { entryId } = useParams();
  const isEditMode = Boolean(entryId);

  /* Load collections */
  useEffect(() => {
    api.get("/api/collections")
      .then(res => setCollections(res.data))
      .catch(() => setError("Failed to load collections"));
  }, []);

  /* Load entry in edit mode */
  useEffect(() => {
    if (!isEditMode) return;

    api.get(`/api/entry/${entryId}`)
      .then(res => {
        setTitle(res.data.title || "");
        setContent(res.data.content || "");

        setSelectedCollectionId(res.data.collection?.id || "");

        const urls =
          res.data.mediaUrls ||
          res.data.mediaList?.map(m => m.fileUrl) ||
          [];

        setExistingImages(urls);
      })
      .catch(() => setError("Failed to load entry"));
  }, [entryId, isEditMode]);

  /* Image handling */
  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map(file => URL.createObjectURL(file));

    setImages(prev => [...prev, ...files]);
    setImagePreviews(prev => [...prev, ...previews]);
  };

  const removeNewImage = (index) => {
    URL.revokeObjectURL(imagePreviews[index]);
    setImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  /* Upload images to Cloudinary */
  const uploadToCloudinary = async () => {
    const uploadedUrls = [];

    for (const file of images) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", UPLOAD_PRESET);

      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        formData
      );

      uploadedUrls.push(res.data.secure_url);
    }

    return uploadedUrls;
  };

  /* Submit entry */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!title.trim() || !content.trim()) {
      setError("Title and content are required");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");

      const newImageUrls = await uploadToCloudinary();

      const payload = {
        title: title.trim(),
        content: content.trim(),
        mediaUrls: [...existingImages, ...newImageUrls],
      };

      if (selectedCollectionId === "NEW") {
        if (!newCollectionName.trim()) {
          setError("Collection name is required");
          setIsSubmitting(false);
          return;
        }
        payload.newCollectionName = newCollectionName.trim();
      } else if (selectedCollectionId) {
        payload.collectionId = Number(selectedCollectionId);
      }

      if (isEditMode) {
        await api.put(`/api/entry/update/${entryId}`, payload);
      } else {
        await api.post("/api/entry/create", payload);
      }

      navigate("/app/dashboard");
    } catch {
      setError("Failed to save entry");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="create-entry-container">
      <form className="create-entry-form" onSubmit={handleSubmit}>
        <h2>{isEditMode ? "Edit Entry" : "New Diary Entry"}</h2>

        {error && <p className="form-error">{error}</p>}

        <input
          type="text"
          placeholder="Entry title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          disabled={isSubmitting}
          required
        />

        {/* Collection Selector */}
        <div className="collection-section">
          <label>Collection</label>

          <select
            value={selectedCollectionId}
            onChange={(e) => {
              setSelectedCollectionId(e.target.value);
              setNewCollectionName("");
            }}
            disabled={isSubmitting}
          >
            <option value="">Personal (Default)</option>

            {collections.map(c => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}

            <option value="NEW">+ Create New Collection</option>
          </select>

          {selectedCollectionId === "NEW" && (
            <input
              type="text"
              placeholder="New collection name"
              value={newCollectionName}
              onChange={e => setNewCollectionName(e.target.value)}
              disabled={isSubmitting}
              required
            />
          )}
        </div>

        <textarea
          placeholder="Write your thoughts here..."
          value={content}
          onChange={e => setContent(e.target.value)}
          disabled={isSubmitting}
          required
        />

        {/* Existing Images */}
        {existingImages.length > 0 && (
          <div className="image-preview-grid">
            {existingImages.map((img, index) => (
              <div key={index} className="image-box">
                <img src={img} alt="entry" />
                <button type="button" onClick={() => removeExistingImage(index)}>
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        {/* New Images */}
        {imagePreviews.length > 0 && (
          <div className="image-preview-grid">
            {imagePreviews.map((img, index) => (
              <div key={index} className="image-box">
                <img src={img} alt="preview" />
                <button type="button" onClick={() => removeNewImage(index)}>
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <label className="file-upload">
          Add Images
          <input
            type="file"
            multiple
            accept="image/*"
            disabled={isSubmitting}
            onChange={handleImageSelect}
          />
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`submit-btn ${isSubmitting ? "loading" : ""}`}
        >
          <span className="btn-text">
            {isEditMode ? "Update Entry" : "Save Entry"}
          </span>
          {isSubmitting && <span className="spinner" />}
        </button>
      </form>
    </div>
  );
};

export default Create;
