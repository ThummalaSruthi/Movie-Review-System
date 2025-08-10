import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- CORRECTED: Removed Link
import { getCurrentUser } from "../utils/auth";
import "./Profile.css";

const Profile = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [role, setRole] = useState("");
    const [activeTab, setActiveTab] = useState("settings");

    const userData = {
        bio: "Movie enthusiast and aspiring film critic. Love exploring different genres and discovering hidden gems.",
        location: "Los Angeles, CA",
        joinedDate: "January 2023",
        reviews: 47,
        avgRating: 4.2,
        profileImageUrl: "https://via.placeholder.com/100"
    };

    useEffect(() => {
        const user = getCurrentUser();
        const userRole = localStorage.getItem('role');
        if (user) {
            setUsername(user);
            setRole(userRole);
        } else {
            navigate("/");
        }
    }, [navigate]);

    return (
        <div className="container mt-5">
            <h2 className="mb-4">User Profile</h2>
            <div className="card p-4 mb-4">
                <div className="d-flex align-items-center">
                    <img src={userData.profileImageUrl} alt="Profile" className="rounded-circle me-3" style={{ width: '100px', height: '100px' }} />
                    <div>
                        <h4 className="mb-1">{username}</h4>
                        <p className="text-muted mb-0">{userData.bio}</p>
                    </div>
                </div>
            </div>

            <div className="card p-4">
                <ul className="nav nav-tabs mb-3" id="profileTabs" role="tablist">
                    <li className="nav-item">
                        <button 
                            className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`}
                            onClick={() => setActiveTab('settings')}
                        >
                            Profile Settings
                        </button>
                    </li>
                    <li className="nav-item">
                        <button 
                            className={`nav-link ${activeTab === 'myReviews' ? 'active' : ''}`}
                            onClick={() => setActiveTab('myReviews')}
                        >
                            My Reviews
                        </button>
                    </li>
                </ul>

                <div className="tab-content" id="profileTabsContent">
                    {activeTab === 'settings' && (
                        <div className="tab-pane fade show active">
                            <h5 className="mb-3">Basic Information</h5>
                            <div className="row">
                                <div className="col-md-6 mb-2"><strong>Role:</strong> {role}</div>
                                <div className="col-md-6 mb-2"><strong>Location:</strong> {userData.location}</div>
                                <div className="col-md-6 mb-2"><strong>Joined:</strong> {userData.joinedDate}</div>
                                <div className="col-md-6 mb-2"><strong>Total Reviews:</strong> {userData.reviews}</div>
                                <div className="col-md-6 mb-2"><strong>Average Rating:</strong> {userData.avgRating}</div>
                            </div>
                            <div className="mt-4">
                                <button className="btn btn-primary">Edit Profile</button>
                            </div>
                        </div>
                    )}
                    {activeTab === 'myReviews' && (
                        <div className="tab-pane fade show active">
                            <h5 className="mb-3">My Reviews</h5>
                            <p>Here you can see all your submitted reviews.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;