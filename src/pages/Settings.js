import React, { useState, useEffect } from "react";
// <-- CORRECTED: Removed useNavigate
import "./Settings.css";

const Settings = () => {
    const [darkMode, setDarkMode] = useState(false);
    const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });

    const handleContactChange = (e) => {
        setContactForm({ ...contactForm, [e.target.name]: e.target.value });
    };

    const handleContactSubmit = (e) => {
        e.preventDefault();
        alert(`Contact form submitted by ${contactForm.name}`);
        setContactForm({ name: "", email: "", message: "" });
    };

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.remove("dark-mode");
        }
    }, [darkMode]);

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Settings</h2>

            <div className="card p-4 mb-4">
                <h5 className="mb-3">Theme</h5>
                <div className="form-check form-switch">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="darkModeSwitch"
                        checked={darkMode}
                        onChange={() => setDarkMode(!darkMode)}
                    />
                    <label className="form-check-label" htmlFor="darkModeSwitch">
                        Dark Mode {darkMode ? "(On)" : "(Off)"}
                    </label>
                </div>
            </div>

            <div className="card p-4">
                <h5 className="mb-3">Contact Us</h5>
                <form onSubmit={handleContactSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input type="text" name="name" className="form-control" value={contactForm.name} onChange={handleContactChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" name="email" className="form-control" value={contactForm.email} onChange={handleContactChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Message</label>
                        <textarea name="message" className="form-control" rows="3" value={contactForm.message} onChange={handleContactChange} required></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">Send</button>
                </form>
            </div>
        </div>
    );
};

export default Settings;