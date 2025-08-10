import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import RegisterBackground from "./assets/registerback.png"; 

const Register = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    // CORRECTED: Use the full enum name as the initial value
    role: "ROLE_REVIEWER",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      alert("Registration successful! Please login.");
      navigate("/");
    } catch (error) {
      alert("Registration failed! " + (error.response?.data?.message || ""));
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage: `url(${RegisterBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="p-4 border rounded shadow-sm"
        style={{
          width: "350px",
          backgroundColor: "rgba(255, 255, 255, 0.5)",
        }}
      >
        <h3 className="mb-4 text-center text-dark">Register</h3>

        <div className="mb-3">
          <label className="form-label text-dark">Username</label>
          <input
            name="username"
            type="text"
            className="form-control"
            value={form.username}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-dark">Password</label>
          <input
            name="password"
            type="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-dark">Role</label>
          <select
            name="role"
            className="form-select"
            value={form.role}
            onChange={handleChange}
          >
            {/* CORRECTED: Use the full enum names */}
            <option value="ROLE_ADMIN">Admin</option>
            <option value="ROLE_REVIEWER">Reviewer</option>
          </select>
        </div>

        <button className="btn btn-primary w-100" type="submit">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;