import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";
import "./AddMovie.css"; // We'll reuse the same CSS

const EditMovie = () => {
    const [movie, setMovie] = useState({
        title: "",
        description: "",
        genre: "",
        imageUrl: "",
    });
    const { id } = useParams(); // Get the movie ID from the URL
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [posterFile, setPosterFile] = useState(null);

    // Fetch the movie data when the component mounts
    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await API.get(`/admin/movies/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setMovie(response.data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch movie:", error);
                alert("Failed to load movie details.");
                navigate("/admin/movies");
            }
        };

        fetchMovie();
    }, [id, navigate]);

    const handleChange = (e) => {
        setMovie({ ...movie, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setPosterFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");

            const formData = new FormData();
            formData.append("title", movie.title);
            formData.append("description", movie.description);
            formData.append("genre", movie.genre);
            if (posterFile) {
                formData.append("poster", posterFile);
            }

            // Perform the PUT request to update the movie
            await API.put(`/admin/movies/${id}`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            });

            alert("Movie updated successfully!");
            navigate("/admin/movies");
        } catch (error) {
            console.error("Failed to update movie:", error);
            alert("Failed to update movie.");
        }
    };
    
    if (loading) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    return (
        <div className="container mt-5" style={{ maxWidth: "600px" }}>
            <h2 className="mb-4">Edit Movie: {movie.title}</h2>
            <form onSubmit={handleSubmit}>
                {/* ... The rest of the form is similar to AddMovie */}
                <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input name="title" className="form-control" value={movie.title} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea name="description" className="form-control" value={movie.description} onChange={handleChange} required rows="3" />
                </div>
                <div className="mb-3">
                    <label className="form-label">Genre</label>
                    <input name="genre" className="form-control" value={movie.genre} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Change Poster</label>
                    <input name="poster" type="file" className="form-control" onChange={handleFileChange} accept="image/*" />
                    {movie.imageUrl && <img src={`http://localhost:8080${movie.imageUrl}`} alt={movie.title} className="mt-2" style={{ maxWidth: "100px" }} />}
                </div>

                <button type="submit" className="btn btn-success">Save Changes</button>
            </form>
        </div>
    );
};

export default EditMovie;