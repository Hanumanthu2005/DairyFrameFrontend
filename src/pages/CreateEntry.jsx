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
  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  /* Load entry in edit mode */
  useEffect(() => {
    if (!isEditMode) return;

    api.get(`/api/entry/${id}`)
      .then(res => {
        setTitle(res.data.title || "");
        setContent(res.data.content || "");

        const urls =
          res.data.mediaUrls ||
          res.data.mediaList?.map(m => m.fileUrl) ||
          [];

        setExistingImages(urls);
      })
      .catch(() => setError("Failed to load entry"));
  }, [id, isEditMode]);

  /* Upload images safely */
  const uploadToCloudinary = async () => {
    const uploadedUrls = [];

    for (const file of images) {
      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", UPLOAD_PRESET);

        const res = await axios.post(
          `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
          formData
        );

        uploadedUrls.push(res.data.secure_url);
      } catch {
        throw new Error("Image upload failed");
      }
    }

    return uploadedUrls;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    /* Validation */
    if (!title.trim() || !content.trim()) {
      setError("Title and content are required");
      return;
    }

    try {
      setError("");
      setIsSubmitting(true);

      const newImageUrls = await uploadToCloudinary();

      const payload = {
        title: title.trim(),
        content: content.trim(),
        mediaUrls: [...existingImages, ...newImageUrls]
      };

      if (isEditMode) {
        await api.put(`/api/entry/update/${id}`, payload);
      } else {
        await api.post("/api/entry/create", payload);
      }

      navigate("/app/dashboard");
    } catch (err) {
      setError(err.message || "Failed to save entry");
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
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
          required
        />

        <textarea
          placeholder="Write your thoughts here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={isSubmitting}
          required
        />

        {existingImages.length > 0 && (
          <div className="existing-images">
            {existingImages.map((img, index) => (
              <img key={index} src={img} alt="entry" />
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
            onChange={(e) => setImages(Array.from(e.target.files))}
          />
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className={isSubmitting ? "loading" : ""}
        >
          {isSubmitting
            ? "Saving..."
            : isEditMode
            ? "Update Entry"
            : "Save Entry"}
        </button>
      </form>
    </div>
  );
};

export default Create;
