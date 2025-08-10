import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import "./AddMovie.css";

const AddMovie = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    genre: "",
  });
  const [poster, setPoster] = useState(null); // New state for the poster image
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // NEW: Handler for the file input change
  const handleFileChange = (e) => {
    setPoster(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Authentication token not found. Please log in again.");
        navigate("/");
        return;
      }

      // Create a FormData object to send both text data and the file
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("genre", form.genre);
      if (poster) {
        formData.append("poster", poster); // Append the file with the key "poster"
      }

      // Updated API call to send FormData
      await API.post("/admin/movies", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data", // This is crucial for file uploads
        },
      });

      alert("Movie added successfully!");
      navigate("/dashboard");
    } catch (error) {
      console.error("Failed to add movie:", error);
      const errorMessage = error.response?.data?.message || "An unexpected error occurred.";
      alert(`Failed to add movie. ${errorMessage}`);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4">Add New Movie</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            name="title"
            className="form-control"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            className="form-control"
            value={form.description}
            onChange={handleChange}
            required
            rows="3"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Genre</label>
          <input
            name="genre"
            className="form-control"
            value={form.genre}
            onChange={handleChange}
            required
          />
        </div>

        {/* NEW: File input for the movie poster */}
        <div className="mb-3">
          <label className="form-label">Movie Poster</label>
          <input
            name="poster"
            type="file"
            className="form-control"
            onChange={handleFileChange}
            accept="image/*"
          />
        </div>

        <button type="submit" className="btn btn-success">
          Add Movie
        </button>
      </form>
    </div>
  );
};

export default AddMovie;