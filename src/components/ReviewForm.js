import React, { useState } from "react";
import API from "../api/api";

const ReviewForm = ({ movieId }) => {
  const [review, setReview] = useState({
    comment: "",
    rating: 1,
  });

  const handleChange = (e) => {
    setReview({ ...review, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post(`/movies/${movieId}/reviews`, review);
      alert("Review submitted!");
      setReview({ comment: "", rating: 1 });
    } catch {
      alert("Failed to submit review.");
    }
  };

  return (
    <form className="mt-3" onSubmit={handleSubmit}>
      <div className="mb-2">
        <textarea
          name="comment"
          className="form-control"
          placeholder="Write your review..."
          value={review.comment}
          onChange={handleChange}
          required
          rows="3"
        />
      </div>

      <div className="mb-2">
        <label className="form-label">Rating</label>
        <select
          name="rating"
          className="form-select"
          value={review.rating}
          onChange={handleChange}
        >
          {[1, 2, 3, 4, 5].map((r) => (
            <option key={r} value={r}>
              {r} Star{r > 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </div>

      <button className="btn btn-primary btn-sm" type="submit">
        Submit Review
      </button>
    </form>
  );
};

export default ReviewForm;
