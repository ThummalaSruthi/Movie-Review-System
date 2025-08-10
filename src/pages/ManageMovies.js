import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";
import { getCurrentUser, logout } from "../utils/auth"; // Import these utility functions
import "./ManageMovies.css";

const ManageMovies = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const [username, setUsername] = useState("John Doe"); // Add state for username

    // Define the backend base URL here
    const backendBaseUrl = "http://localhost:8080";

    // This useEffect hook gets the username on component load
    useEffect(() => {
        const user = getCurrentUser();
        if (user) {
            setUsername(user);
        }
    }, []);

    const fetchMovies = useCallback(async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            if (!token) {
                navigate("/");
                return;
            }
            const response = await API.get("/admin/movies", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setMovies(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch movies:", err);
            setError("Failed to load movies. Please check your network or login again.");
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        fetchMovies();
    }, [fetchMovies]);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this movie?")) {
            try {
                const token = localStorage.getItem("token");
                await API.delete(`/admin/movies/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                alert("Movie deleted successfully!");
                fetchMovies();
            } catch (err) {
                console.error("Failed to delete movie:", err);
                alert("Failed to delete movie.");
            }
        }
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger text-center mt-5" role="alert">
                {error}
            </div>
        );
    }
    
    return (
        <div className="manage-movies-layout">
            <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
                <div className="container-fluid">
                    <Link className="navbar-brand d-flex align-items-center" to="/">
                        <i className="bi bi-film me-2"></i> MovieReviewSystem
                    </Link>
                    <div className="collapse navbar-collapse">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link" to="/dashboard">Dashboard</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link active" to="/movies">Movies</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/add-movie" className="btn btn-primary">
                                    <i className="bi bi-plus me-1"></i> Add Movie
                                </Link>
                            </li>
                        </ul>
                        <form className="d-flex me-3">
                            <input
                                className="form-control me-2"
                                type="search"
                                placeholder="Search movies..."
                                aria-label="Search"
                            />
                        </form>
                        <ul className="navbar-nav">
                            <li className="nav-item dropdown">
                                <button 
                                    className="nav-link dropdown-toggle" 
                                    type="button" 
                                    id="navbarDropdown" 
                                    data-bs-toggle="dropdown" 
                                    aria-expanded="false"
                                >
                                    <i className="bi bi-person-circle me-1"></i> {username} {/* Use dynamic username */}
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                                    <li><Link className="dropdown-item" to="/profile">Profile</Link></li>
                                    <li><Link className="dropdown-item" to="/settings">Settings</Link></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><button className="dropdown-item" onClick={() => logout(navigate)}>Logout</button></li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* The rest of the component remains the same */}
            <div className="container-fluid py-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                        <h2 className="mb-0">Movie Management</h2>
                        <p className="text-muted">Manage your movie catalog with comprehensive CRUD operations and advanced filtering capabilities.</p>
                    </div>
                </div>
                
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <Link to="/add-movie" className="btn btn-primary me-2">
                        <i className="bi bi-plus me-2"></i> Add New Movie
                    </Link>
                    <div className="d-flex w-50">
                        <input className="form-control me-2" type="search" placeholder="Search movies by title, genre, or description..." />
                        <button className="btn btn-outline-secondary">
                            <i className="bi bi-search"></i>
                        </button>
                    </div>
                    <span className="text-muted ms-3">{movies.length} movies total</span>
                </div>

                <div className="card p-3 mb-4">
                    <div className="d-flex align-items-center" data-bs-toggle="collapse" href="#filterCollapse" role="button" aria-expanded="false" aria-controls="filterCollapse">
                        <i className="bi bi-funnel me-2"></i> Filters
                        <i className="bi bi-chevron-down ms-auto"></i>
                    </div>
                    <div className="collapse mt-3" id="filterCollapse">
                        <div className="row">
                            <div className="col-md-3">
                                <label className="form-label">Genre</label>
                                <select className="form-select">
                                    <option>Select an option</option>
                                </select>
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">Release Year</label>
                                <select className="form-select">
                                    <option>Select an option</option>
                                </select>
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">Minimum Rating</label>
                                <select className="form-select">
                                    <option>Select an option</option>
                                </select>
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">Review Count</label>
                                <select className="form-select">
                                    <option>Select an option</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card p-3">
                    <table className="table movie-management-table">
                        <thead>
                            <tr>
                                <th scope="col" style={{ width: "2%" }}>
                                    <input type="checkbox" className="form-check-input" />
                                </th>
                                <th scope="col" style={{ width: "8%" }}>Poster</th>
                                <th scope="col" style={{ width: "25%" }}>Title <i className="bi bi-caret-up-fill"></i></th>
                                <th scope="col">Genre</th>
                                <th scope="col">Rating <i className="bi bi-caret-up-fill"></i></th>
                                <th scope="col">Reviews <i className="bi bi-caret-up-fill"></i></th>
                                <th scope="col" style={{ width: "10%" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {movies.length > 0 ? (
                                movies.map((movie) => (
                                    <tr key={movie.id}>
                                        <td><input type="checkbox" className="form-check-input" /></td>
                                        <td>
                                            <img src={movie.imageUrl ? `${backendBaseUrl}${movie.imageUrl}` : `https://via.placeholder.com/60x90.png?text=${movie.title}`} alt={movie.title} className="movie-poster" />
                                        </td>
                                        <td>
                                            <div>
                                                <strong>{movie.title}</strong>
                                                <p className="text-muted small mb-0">{movie.description}</p>
                                            </div>
                                        </td>
                                        <td>{movie.genre}</td>
                                        <td>{movie.rating || 'N/A'}</td>
                                        <td>{movie.reviews ? (Array.isArray(movie.reviews) ? movie.reviews.length : movie.reviews) : 'N/A'}</td>
                                        <td>
                                            <Link to={`/admin/movies/${movie.id}`} className="btn btn-sm btn-outline-primary me-2"><i className="bi bi-pencil"></i></Link>
                                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(movie.id)}><i className="bi bi-trash"></i></button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="text-center">No movies found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ManageMovies;