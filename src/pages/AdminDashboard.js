import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../utils/auth";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("John Doe");

  // Sample data for the review trends chart
  const reviewTrendsData = [
    { name: "1", reviews: 4 },
    { name: "2", reviews: 0 },
    { name: "3", reviews: 0 },
    { name: "4", reviews: 5 },
    { name: "5", reviews: 0 },
    { name: "6", reviews: 7 }
  ];

  // Your existing dashboard data
  const dashboardData = {
    totalMovies: 6,
    totalReviews: 3,
    avgRating: 4.2,
    recentActivity: 24,
    recentUploads: [
      { title: "The Dark Knight", status: "Published", date: "2025-07-28" },
      { title: "Inception", status: "Pending", date: "2025-07-27" },
      { title: "Interstellar", status: "Published", date: "2025-07-26" },
    ],
    pendingReviews: [
      { title: "The Matrix", by: "John Smith", date: "2025-07-29" },
      { title: "Avatar", by: "Sarah Johnson", date: "2025-07-28" },
    ],
    genreDistribution: "https://via.placeholder.com/400x200.png?text=Genre+Distribution+Chart",
    topRatedMovies: "https://via.placeholder.com/600x200.png?text=Top+Rated+Movies",
  };

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setUsername(user);
    }
  }, []);

  return (
    <div className="admin-dashboard-layout">
      {/* Navbar Section */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
        <div className="container-fluid">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <i className="bi bi-film me-2"></i> MovieReviewSystem
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" to="/dashboard">Dashboard</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/movies">Movies</Link>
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
                  <i className="bi bi-person-circle me-1"></i> {username}
                </button>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                  <li><Link className="dropdown-item" to="/profile"><i className="bi bi-person me-2"></i> Profile</Link></li>
                  <li><Link className="dropdown-item" to="/settings"><i className="bi bi-gear me-2"></i> Settings</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item" onClick={() => logout(navigate)}><i className="bi bi-box-arrow-right me-2"></i> Logout</button></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main content container */}
      <div className="container-fluid py-4">
        <div className="row">
          {/* Main Content Column */}
          <div className="col-md-9">
            <h2 className="mb-2">Admin Dashboard</h2>
            <p className="text-muted mb-4">Welcome back! Here's what's happening with your movie catalog today.</p>

            {/* Stat Cards */}
            <div className="row g-4 mb-4">
              <div className="col-md-3">
                <div className="card text-center p-3">
                  <i className="bi bi-film text-primary fs-3 mb-2"></i>
                  <h4 className="card-title">{dashboardData.totalMovies}</h4>
                  <p className="card-text text-muted">Total Movies</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card text-center p-3">
                  <i className="bi bi-chat-left-text text-success fs-3 mb-2"></i>
                  <h4 className="card-title">{dashboardData.totalReviews}</h4>
                  <p className="card-text text-muted">Total Reviews</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card text-center p-3">
                  <i className="bi bi-star text-warning fs-3 mb-2"></i>
                  <h4 className="card-title">{dashboardData.avgRating}</h4>
                  <p className="card-text text-muted">Average Rating</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card text-center p-3">
                  <i className="bi bi-activity text-info fs-3 mb-2"></i>
                  <h4 className="card-title">{dashboardData.recentActivity}</h4>
                  <p className="card-text text-muted">Recent Activity</p>
                </div>
              </div>
            </div>

            {/* Quick Actions & Review Trends */}
            <div className="row g-4 mb-4">
              <div className="col-md-5">
                <div className="card p-4">
                  <h5>Quick Actions</h5>
                  <Link to="/add-movie" className="btn btn-primary w-100 mb-2">
                    <i className="bi bi-plus me-2"></i> Add New Movie
                  </Link>
                  <Link to="/admin/movies" className="btn btn-outline-secondary w-100">
                      <i className="bi bi-pencil-square me-2"></i> Manage Movies
                  </Link>
                </div>
              </div>
              <div className="col-md-7">
                <div className="card p-4">
                  <h5>Review Trends</h5>
                  {/* DYNAMIC GRAPH ADDED HERE */}
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={reviewTrendsData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="reviews" stroke="#8884d8" activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
            
            {/* Genre Distribution & Top Rated Movies */}
            <div className="row g-4 mb-4">
              <div className="col-md-5">
                <div className="card p-4">
                  <h5>Genre Distribution</h5>
                  {/* Dynamic image source using state */}
                  <img src="/assets/genre.png"alt="Genre Distribution Chart" className="img-fluid" />
                </div>
              </div>
              <div className="col-md-7">
                <div className="card p-4">
                  <h5>Top Rated Movies</h5>
                  {/* Dynamic image source using state */}
                  <img src="/assets/top rated.jpeg" alt="Top Rated Movies" className="img-fluid" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Sidebar Section */}
          <div className="col-md-3">
            <div className="card mb-4 p-3">
              <h5>Recent Uploads</h5>
              <ul className="list-unstyled">
                {dashboardData.recentUploads.map((upload, index) => (
                  <li key={index} className="mb-2">
                    <p className="mb-0">{upload.title}</p>
                    <small className="text-muted">{upload.date} - <span className={`text-${upload.status === 'Published' ? 'success' : 'warning'}`}>{upload.status}</span></small>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-3">
              <h5>Pending Reviews</h5>
              <ul className="list-unstyled">
                {dashboardData.pendingReviews.map((review, index) => (
                  <li key={index} className="mb-2">
                    <p className="mb-0">{review.title} by {review.by}</p>
                    <small className="text-muted">{review.date}</small>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;