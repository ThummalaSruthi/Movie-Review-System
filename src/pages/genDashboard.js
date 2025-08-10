import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../utils/auth"; // Import these utility functions
import "./genDashboard.css";

const initialMovies = [
    // ... (Your initialMovies array is unchanged)
    {
      id: 1,
      title: "The Dark Knight",
      genre: "Action",
      tags: ["Featured"],
      rating: 4.8,
      reviews: 2847,
      year: 2008,
      duration: 152,
      description:
        "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        image: "/assets/dark.jpeg", // Use a path relative to the public folder
      thumbnail: "/assets/dark.jpeg",
    },
    {
      id: 2,
      title: "Inception",
      genre: "Sci-Fi",
      tags: ["Sci-Fi"],
      rating: 4.7,
      reviews: 3156,
      year: 2010,
      duration: 148,
      description:
        "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
      thumbnail: "/assets/Inception.jpeg",
    },
    {
      id: 3,
      title: "Pulp Fiction",
      genre: "Crime",
      tags: ["Crime"],
      rating: 4.6,
      reviews: 2934,
      year: 1994,
      duration: 154,
      description:
        "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
      thumbnail: "/assets/Pulp Fiction.jpeg",
    },
    {
      id: 4,
      title: "Interstellar",
      genre: "Sci-Fi",
      tags: ["Sci-Fi"],
      rating: 4.5,
      reviews: 2876,
      year: 2014,
      duration: 169,
      description:
        "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      thumbnail: "/assets/Interstellar_.jpeg",
    },
    {
      id: 5,
      title: "Parasite",
      genre: "Thriller",
      tags: ["Thriller"],
      rating: 4.6,
      reviews: 2156,
      year: 2019,
      duration: 132,
      description:
        "A poor family schemes to become employed by a wealthy family, infiltrating their lives and taking over their home.",
      thumbnail: "/assets/PARASITE.jpeg",
    },
    {
      id: 6,
      title: "Avengers: Endgame",
      genre: "Action",
      tags: ["Action", "Sci-Fi"],
      rating: 4.8,
      reviews: 4500,
      year: 2019,
      duration: 181,
      description:
        "Adrift in space with no food or water, Tony Stark sends a message to Pepper Potts as his oxygen supply starts to dwindle.",
      thumbnail: "/assets/EndGame.jpeg",
    },
    {
      id: 7,
      title: "Spider-Man: No Way Home",
      genre: "Action",
      tags: ["Action", "Sci-Fi"],
      rating: 4.7,
      reviews: 3800,
      year: 2021,
      duration: 148,
      description:
        "Peter Parker asks Doctor Strange to help him make his identity a secret again, but the spell goes horribly wrong.",
      thumbnail: "/assets/SpiderMan_NoWayHome.jpeg",
    },
];

const GenDashboard = () => {
    const [movies, setMovies] = useState(initialMovies);
    const [activeFilters, setActiveFilters] = useState({
        genre: [],
        year: [],
        rating: null,
    });
    const navigate = useNavigate();
    const [username, setUsername] = useState("John Doe"); // Add state for username

    // This useEffect hook gets the username on component load
    useEffect(() => {
        const user = getCurrentUser();
        if (user) {
            setUsername(user);
        }
    }, []);

    const handleFilterClick = (type, value) => {
        setActiveFilters(prevFilters => {
            const currentFilters = prevFilters[type] || [];
            const newFilters = currentFilters.includes(value)
                ? currentFilters.filter(item => item !== value)
                : [...currentFilters, value];
            
            return { ...prevFilters, [type]: newFilters };
        });
        console.log(`Filtering by ${type}: ${value}`);
    };

    const handleSortClick = (sortType) => {
        let sortedMovies = [...movies];
        if (sortType === 'popular') {
            sortedMovies.sort((a, b) => b.reviews - a.reviews);
        } else if (sortType === 'rated') {
            sortedMovies.sort((a, b) => b.rating - a.rating);
        } else if (sortType === 'newest') {
            sortedMovies.sort((a, b) => b.year - a.year);
        }
        setMovies(sortedMovies);
    };

    return (
        <div className="discover-movies-layout">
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
                                <button className="btn btn-primary">
                                    <i className="bi bi-plus me-1"></i> Add Movie
                                </button>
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
                <div className="mb-5">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h2 className="mb-0">Discover Movies</h2>
                        <button className="btn btn-outline-secondary">
                            <i className="bi bi-arrow-clockwise me-2"></i>Refresh
                        </button>
                    </div>
                    <p className="text-muted mb-4">Explore our collection of {movies.length} movies and share your reviews</p>

                    <div className="featured-movie-banner p-4 rounded shadow-sm d-flex align-items-center position-relative">
                        <img src={movies[0].image} alt={movies[0].title} className="banner-bg-img" />
                        <div className="banner-overlay"></div>
                        <div className="banner-content text-white position-relative">
                            <span className="badge bg-danger rounded-pill me-2">Featured</span>
                            <span className="badge bg-secondary rounded-pill">{movies[0].genre}</span>
                            <h3 className="mt-3">{movies[0].title}</h3>
                            <div className="d-flex align-items-center mb-3">
                                <div className="star-rating me-2">
                                    <i className="bi bi-star-fill text-warning"></i>
                                    <i className="bi bi-star-fill text-warning"></i>
                                    <i className="bi bi-star-fill text-warning"></i>
                                    <i className="bi bi-star-fill text-warning"></i>
                                    <i className="bi bi-star-half text-warning"></i>
                                </div>
                                <span className="me-2">{movies[0].rating} ({movies[0].reviews} reviews)</span>
                                <span>{movies[0].year}</span>
                                <span>{movies[0].duration} min</span>
                            </div>
                            <p className="w-75">{movies[0].description}</p>
                            <div className="d-flex">
                                <button className="btn btn-primary me-2"><i className="bi bi-info-circle me-2"></i>View Details</button>
                                <button className="btn btn-outline-light"><i className="bi bi-plus me-2"></i>Add to Watchlist</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-3">
                        <div className="card p-4">
                            <h4 className="mb-3">Filters</h4>
                            <hr />
                            <div className="mb-4">
                                <h5>Genre</h5>
                                <div className="d-flex flex-wrap">
                                    {["Action", "Drama", "Sci-Fi", "Crime", "Thriller", "Comedy", "Horror", "Romance"].map((genre) => (
                                        <button
                                            key={genre}
                                            className={`btn rounded-pill btn-sm me-2 mb-2 ${
                                                activeFilters.genre.includes(genre) ? "btn-primary" : "btn-outline-secondary"
                                            }`}
                                            onClick={() => handleFilterClick('genre', genre)}
                                        >
                                            {genre}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="mb-4">
                                <h5>Release Year</h5>
                                <div className="d-flex flex-wrap">
                                    {["2023", "2022", "2021", "2020", "2019", "2010s", "2000s", "1990s"].map((year) => (
                                        <button
                                            key={year}
                                            className={`btn rounded-pill btn-sm me-2 mb-2 ${
                                                activeFilters.year.includes(year) ? "btn-primary" : "btn-outline-secondary"
                                            }`}
                                            onClick={() => handleFilterClick('year', year)}
                                        >
                                            {year}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="mb-4">
                                <h5>Minimum Rating</h5>
                                <div className="d-flex flex-column">
                                    {["4+ Stars", "3+ Stars", "2+ Stars", "1+ Stars"].map((rating) => (
                                        <button
                                            key={rating}
                                            className={`btn text-start btn-sm mb-2 ${
                                                activeFilters.rating === rating ? "btn-primary" : "btn-outline-secondary"
                                            }`}
                                            onClick={() => handleFilterClick('rating', rating)}
                                        >
                                            {rating}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-9">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <p className="text-muted">{movies.length} movies found</p>
                            <div className="dropdown">
                                <button className="btn btn-light dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Most Popular
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li><button className="dropdown-item" onClick={() => handleSortClick('popular')}>Most Popular</button></li>
                                    <li><button className="dropdown-item" onClick={() => handleSortClick('rated')}>Highest Rated</button></li>
                                    <li><button className="dropdown-item" onClick={() => handleSortClick('newest')}>Newest First</button></li>
                                </ul>
                            </div>
                        </div>
                        <div className="row g-4">
                            {movies.map((movie) => (
                                <div key={movie.id} className="col-md-4">
                                    <div className="card movie-card h-100">
                                        <div className="movie-card-header position-relative">
                                            <img src={movie.thumbnail} className="card-img-top" alt={movie.title} />
                                            <span className="badge bg-dark rounded-pill movie-rating-badge"><i className="bi bi-star-fill text-warning me-1"></i>{movie.rating}</span>
                                            {movie.tags.map((tag) => (
                                                <span key={tag} className="badge bg-secondary rounded-pill movie-tag-badge">{tag}</span>
                                            ))}
                                        </div>
                                        <div className="card-body">
                                            <h5 className="card-title">{movie.title}</h5>
                                            <p className="card-text text-muted">({movie.reviews} reviews)</p>
                                            <small className="text-muted">{movie.year} | {movie.duration} min</small>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="d-flex justify-content-center mt-5">
                            <button className="btn btn-secondary"><i className="bi bi-chevron-down me-2"></i> Load More Movies</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GenDashboard;