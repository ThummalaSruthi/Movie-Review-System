import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import LoginBackground from "./assets/loginback.png"; // Import the image from your assets folder

const Login = () => {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", credentials);
      const { jwt, role } = res.data;

      if (!jwt) {
        alert("Login failed: No token returned");
        return;
      }

      localStorage.setItem("token", jwt);
      localStorage.setItem("role", role);

      // Corrected navigation path: from "/admin" to "/dashboard"
      if (role === "ROLE_ADMIN") {
        navigate("/dashboard"); 
      } else if (role === "ROLE_REVIEWER") {
        navigate("/reviewer");
      } else {
        alert("Unknown user role");
      }
    } catch (error) {
      alert("Login failed! Check your username/password.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage: `url(${LoginBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="p-5 rounded shadow"
        style={{
          width: "350px",
          backgroundColor: "rgba(255, 255, 255, 0.5)",
        }}
      >
        <h3 className="mb-4 text-center text-dark">Login</h3>
        <input
          type="text"
          name="username"
          placeholder="Username"
          className="form-control mb-3"
          value={credentials.username}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="form-control mb-3"
          value={credentials.password}
          onChange={handleChange}
          required
        />
        <button className="btn btn-primary w-100 mb-3">Login</button>
        <p className="text-center text-dark">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;