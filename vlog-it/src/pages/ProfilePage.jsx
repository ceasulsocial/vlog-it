import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../pagescss/ProfilePage.css";
import Navbar from "../components/Navbar";
import camera_icon from "../assets/camera_icon.png";
import filter_icon from "../assets/filter_icon.png";
import { supabase } from "../supabaseClient";
import xbutton from "../assets/xbutton.png";
import VideoCard from "../components/VideoCard";

export default function ProfilePage(){
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [videos, setVideos] = useState([]); 
    const [error, setError] = useState("");
    const [selectedVideo, setSelectedVideo] = useState(null);

    useEffect(() => {
        const fetchUserData = async () => {
            const token = localStorage.getItem("token");
            
            if (!token) {
                navigate("/signin");
                return;
            }

            try {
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

    const handleLike = async (videoId) => {
        const token = localStorage.getItem("token");
        try {
            const response = await fetch(`http://127.0.0.1:5000/api/videos/like/${videoId}`, {
                method: "PUT",
                headers: { "Authorization": `Bearer ${token}` }
            });
            const data = await response.json();
            if (response.ok) {
                setVideos(videos.map(v => v._id === videoId ? { ...v, likes: data.likes } : v));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleView = async (videoId) => {
        try {
            const response = await fetch(`http://127.0.0.1:5000/api/videos/view/${videoId}`, { method: "PUT" });
            const data = await response.json();
            
            if (response.ok) {
                setVideos(videos.map(v => v._id === videoId ? { ...v, views: data.views } : v));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteVideo = async (videoId, videoUrl) => {
        if (!window.confirm("Are you sure you want to delete this vlog?")) return;

        try {
            const token = localStorage.getItem("token");
            const fileName = videoUrl.split('/').pop();

            await supabase.storage.from('vlogs').remove([fileName]);

            const response = await fetch(`http://127.0.0.1:5000/api/videos/${videoId}`, {
                method: "DELETE",
                headers: { "Authorization": `Bearer ${token}` }
            });

            if (response.ok) {
                setVideos(videos.filter(v => v._id !== videoId));
                setSelectedVideo(null);
            } else {
                alert("Failed to delete video from database");
            }

        } catch (err) {
            console.error(err);
            alert("Something went wrong.");
        }
    };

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
            <div className = "tung-centerer">
                <div className="profile-container">
                   <div className="profile-top">
                        <button className="profile-button" onClick={() => navigate("/dashboard")}>
                            <img src={camera_icon} alt="Camera" />
                        </button>
                        
                        <div className="profile-info">
                            <h1>{user ? user.username : "username"}</h1>
                            <div className="profile-stats">
                                <h4>Subscribers: 0</h4>
                                <button className="box-profile-button">
                                    Edit Profile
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

                    <div className="video-grid">
                        {videos.length === 0 ? (
                            <p style={{ color: "white", marginLeft: "32px" }}>No vlogs uploaded yet.</p>
                        ) : (
                            videos.map((video) => (
                                <VideoCard 
                                    key={video._id} 
                                    video={video} 
                                    onLike={handleLike}
                                    onView={handleView}
                                    showStats={false}
                                />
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

            {selectedVideo && (
                <div className="edit-vlog-overlay" onClick={() => setSelectedVideo(null)}>
                    
                    <div className="edit-vlog-modal" onClick={(e) => e.stopPropagation()}>

                        <button className="edit-vlog-close" onClick={() => setSelectedVideo(null)}>
                            <img src={xbutton} alt="Close" />
                        </button>

                        <div className="edit-vlog-top-row">
                            
                            <div className="edit-vlog-video"> 
                                <video src={selectedVideo.videoUrl} controls />
                            </div>

                            <div className="edit-vlog-fields">
                                <div className="edit-vlog-field">
                                    <label>Video name:</label>
                                    <input 
                                        type="text" 
                                        defaultValue={selectedVideo.title} 
                                        readOnly 
                                    />
                                </div>

                                <div className="edit-vlog-field">
                                    <label>Description:</label>
                                    <input 
                                        type="text" 
                                        defaultValue={selectedVideo.description} 
                                        readOnly 
                                    />
                                </div>
                                <div className="edit-vlog-field">
                                    <label>Tags:</label>
                                    <input 
                                        type="text" 
                                        defaultValue={selectedVideo.tags || "No tags"} 
                                        readOnly 
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="edit-vlog-bottom-row">
                            <button 
                                className="edit-vlog-delete-btn" 
                                onClick={() => handleDeleteVideo(selectedVideo._id, selectedVideo.videoUrl)}
                            >
                                Delete video
                            </button>
                        </div>

                    </div>

                </div>
            )}
         </div>
    );
}