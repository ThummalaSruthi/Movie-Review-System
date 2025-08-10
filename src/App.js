import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./auth/login";
import Register from "./auth/register";

// Import all the components
import AdminDashboard from "./pages/AdminDashboard";
import ReviewerDashboard from "./pages/ReviewerDashboard";
import GenDashboard from "./pages/genDashboard"; 
import AddMovie from "./pages/AddMovie";
import ManageMovies from "./pages/ManageMovies";
import EditMovie from "./pages/EditMovie";

// CORRECTED: Import the actual Profile and Settings components
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* User dashboards */}
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/reviewer" element={<ReviewerDashboard />} />

        {/* New movie-related routes */}
        <Route path="/movies" element={<GenDashboard />} />
        <Route path="/add-movie" element={<AddMovie />} />
        <Route path="/admin/movies" element={<ManageMovies />} />
        <Route path="/admin/movies/:id" element={<EditMovie />} /> 

        {/* CORRECTED: Use the actual Profile and Settings components */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Router>
  );
}

export default App;