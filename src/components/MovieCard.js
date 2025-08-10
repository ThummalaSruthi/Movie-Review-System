import React, { useState } from "react";
import ReviewForm from "./ReviewForm";

const MovieCard = ({ movie }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);

  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{movie.title}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{movie.genre}</h6>
        <p className="card-text flex-grow-1">{movie.description}</p>

        <button
          className="btn btn-outline-primary mt-auto"
          onClick={() => setShowReviewForm(!showReviewForm)}
        >
          {showReviewForm ? "Cancel" : "Add Review"}
        </button>

        {showReviewForm && <ReviewForm movieId={movie.id} />}
      </div>
    </div>
  );
};

export default MovieCard;
