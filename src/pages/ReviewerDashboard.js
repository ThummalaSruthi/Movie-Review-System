import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import { getCurrentUser, logout } from "../utils/auth";
import "./ReviewerDashboard.css";

const ReviewerDashboard = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const [username, setUsername] = useState("John Doe");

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
            const response = await API.get("/reviewer/movies", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setMovies(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch movies:", err);
            setError("Failed to load movies.");
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        fetchMovies();
    }, [fetchMovies]);

    const handleReviewSubmit = async (e, movieId) => {
        e.preventDefault();
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Authentication token not found. Please log in again.");
            navigate("/");
            return;
        }

        const form = e.target;
        const reviewData = {
            comment: form.comment.value,
            rating: form.rating.value,
            movie: { id: movieId }
        };

        try {
            await API.post("/reviewer/reviews", reviewData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            alert("Review submitted successfully!");
            fetchMovies();
        } catch (error) {
            console.error("Failed to submit review:", error);
            alert("Failed to submit review.");
        }
    };

    if (loading) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    if (error) {
        return <div className="alert alert-danger text-center mt-5" role="alert">{error}</div>;
    }

    return (
        <div className="reviewer-dashboard-layout">
            <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
                <div className="container-fluid">
                    <Link className="navbar-brand d-flex align-items-center" to="/">
                        <i className="bi bi-film me-2"></i> MovieReview Pro
                    </Link>
                    <div className="collapse navbar-collapse">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" to="/reviewer">Dashboard</Link>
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
                                    <i className="bi bi-person-circle me-1"></i> {username}
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                                    <li><Link className="dropdown-item" to="/Profile">Profile</Link></li>
                                    <li><Link className="dropdown-item" to="/Settings">Settings</Link></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><button className="dropdown-item" onClick={() => logout(navigate)}>Logout</button></li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            <h2 className="text-center my-4">Reviewer Dashboard</h2>
            <p className="text-center text-muted mb-5">
                Browse movies and submit your reviews.
            </p>

            <div className="container">
                <div className="row g-4">
                    {movies.map((movie) => (
                        <div className="col-md-6" key={movie.id}>
                            <div className="card movie-review-card h-100">
                                <div className="row g-0">
                                    <div className="col-md-4">
                                        <img src={`http://localhost:8080${movie.imageUrl}`} className="img-fluid movie-poster" alt={movie.title} />
                                    </div>
                                    <div className="col-md-8">
                                        <div className="card-body">
                                            <h5 className="card-title">{movie.title}</h5>
                                            <p className="card-text text-muted">{movie.description}</p>
                                            <p className="card-text"><small className="text-muted">Genre: {movie.genre}</small></p>
                                            <div className="review-form mt-3">
                                                <h6 className="card-subtitle mb-2">Your Review</h6>
                                                <form onSubmit={(e) => handleReviewSubmit(e, movie.id)}>
                                                    <div className="mb-2">
                                                        <input type="number" name="rating" className="form-control form-control-sm" placeholder="Rating (1-5)" min="1" max="5" required />
                                                    </div>
                                                    <div className="mb-2">
                                                        <textarea name="comment" className="form-control form-control-sm" placeholder="Your comment" required></textarea>
                                                    </div>
                                                    <button type="submit" className="btn btn-primary btn-sm">Submit Review</button>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ReviewerDashboard;