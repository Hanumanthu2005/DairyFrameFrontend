import { useState } from "react";
import axios from "axios";
import api from "../api/axios";

const CLOUD_NAME = "dzoenaix1";
const UPLOAD_PRESET = "diary_upload";

const CreateEntry = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [images, setImages] = useState([]);

  const uploadToCloudinary = async () => {
    const uploadedUrls = [];

    for (let file of images) {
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const imageUrls = await uploadToCloudinary();

    const entryPayload = {
      title,
      content,
      mediaUrls: imageUrls
    };

    await api.post("/api/entry/createEntry", entryPayload);

    alert("Entry created successfully");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        onChange={(e) => setContent(e.target.value)}
      />

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={(e) => setImages(e.target.files)}
      />

      <button type="submit">Save Entry</button>
    </form>
  );
};

export default CreateEntry;
