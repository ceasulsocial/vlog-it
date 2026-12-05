import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../pagescss/ProfilePage.css";
import Navbar from "../components/Navbar";
import camera_icon from "../assets/camera_icon.png";
import filter_icon from "../assets/filter_icon.png";

export default function ProfilePage(){
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [videos, setVideos] = useState([]); // Added state for videos
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUserData = async () => {
            const token = localStorage.getItem("token");
            
            if (!token) {
                navigate("/signin");
                return;
            }

            try {
                // Fetch User
                const response = await fetch("http://127.0.0.1:5000/api/users/profile", {
                    method: "GET",
                    headers: { "Authorization": `Bearer ${token}` }
                });

                const data = await response.json();

                if (response.ok) {
                    setUser(data);
                } else {
                    localStorage.removeItem("token");
                    navigate("/signin");
                }

                // Fetch Videos
                const videoRes = await fetch("http://127.0.0.1:5000/api/videos/my-videos", {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                
                if (videoRes.ok) {
                    setVideos(await videoRes.json());
                }

            } catch (err) {
                setError("Failed to connect to server.");
            }
        };

        fetchUserData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/signin");
    };

    if (!user && !error) {
        return <p style={{ textAlign: "center", marginTop: "100px", color: "white" }}>Loading profile...</p>;
    }

    return (
         <div className="page-layout profile-page-layout">
            <Navbar />
            <div className = "tung-centerer"> {/* tung centerer is a class that is a tung centerer that centers the tung in the centerer */}
                <div className="profile-container">
                   <div className="profile-top">
                        <button className="profile-button" onClick={() => navigate("/dashboard")}>
                            <img src={camera_icon} alt="Camera" />
                        </button>
                        
                        <div className="profile-info">
                            <h1>{user ? user.username : "username"}</h1>
                            <div className="profile-stats">
                                <h4>Subscribers: 1000</h4>
                                <button className="box-profile-button" onClick={handleLogout}>
                                    Log Out
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="profile-buttons">
                        <button className="box-profile-button" onClick={() => navigate("/addvlog")}>Create Post</button>
                        <h2>My Vlogs</h2>
                        <button className="box-profile-button" onClick={() => navigate("/dashboard")}>
                            <img src={filter_icon} alt="Filter" className="btn-icon" />
                            Filters
                        </button>
                    </div>

                    {/* NEW: Video Grid */}
                    <div className="video-grid">
                        {videos.length === 0 ? (
                            <p style={{ color: "white", marginLeft: "32px" }}>No vlogs uploaded yet.</p>
                        ) : (
                            videos.map((video) => (
                                <div key={video._id} className="video-card">
                                    <video 
                                        src={video.videoUrl} 
                                        controls 
                                        style={{ width: "100%", borderRadius: "12px" }}
                                    />
                                    <h3 style={{ margin: "10px 0 5px 0", color: "white" }}>{video.title}</h3>
                                    <p style={{ margin: 0, fontSize: "14px", color: "#ccc" }}>{video.description}</p>
                                </div>
                            ))
                        )}
                    </div>
                    
                    {error && (
                    <div className="error-box">
                        <p style={{ color: "white" }}>{error}</p>
                    </div>
                    )}
                </div>
            </div>
         </div>
    );
}