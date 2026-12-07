import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../pagescss/ProfilePage.css";
import Navbar from "../components/Navbar";
import camera_icon from "../assets/camera_icon.png";
import { supabase } from "../supabaseClient";
import xbutton from "../assets/xbutton.png";
import VideoCard from "../components/VideoCard";
import FilterButton from "../components/FilterButton";

export default function ProfilePage(){
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [videos, setVideos] = useState([]); 
    const [error, setError] = useState("");
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [tagFilter, setTagFilter] = useState("");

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
                setError("Failed to connect to server");
            }
        };

        fetchUserData();
    }, [navigate]);

    const handlePfpUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        try {
            const token = localStorage.getItem("token");
            const fileName = `pfp_${Date.now()}_${file.name}`;

            const { error: uploadError } = await supabase.storage
                .from('vlogs')
                .upload(fileName, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('vlogs')
                .getPublicUrl(fileName);

            const response = await fetch("http://127.0.0.1:5000/api/users/profile-picture", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ profilePicture: publicUrl })
            });

            if (!response.ok) throw new Error("Failed to save profile picture");

            setUser((currentUser) => ({
                ...currentUser,
                profilePicture: publicUrl
            }));
        } catch (err) {
            console.error(err);
            alert("Failed to upload profile picture.");
        }
    };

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
            alert("something went wrong");
        }
    };

    const filteredVideos = videos.filter((video) => {
        const searchTags = tagFilter.toLowerCase().trim().split(/\s+/).filter(Boolean);
        if (searchTags.length === 0) return true;

        const videoTags = video.tags ? video.tags.toLowerCase().split(",").map((tag) => tag.trim()) : [];
        return searchTags.some((searchTag) => videoTags.some((videoTag) => videoTag.includes(searchTag)));
    });

    if (!user && !error) {
        return <p style={{ textAlign: "center", marginTop: "100px", color: "white" }}>Loading profile...</p>;
    }

    return (
         <div className="page-layout profile-page-layout">
            <Navbar />
            <div className = "tung-centerer">
                <div className="profile-container">
                   <div className="profile-top">
                        
                        <label className="profile-button" style={{ cursor: "pointer", overflow: "hidden" }}>
                        <input 
                            type="file" 
                            accept="image/*" 
                            style={{ display: "none" }} 
                            onChange={handlePfpUpload} 
                        />
                        {user?.profilePicture ? (
                            <img 
                                src={user.profilePicture} 
                                alt="Profile" 
                                className="uploaded-pfp" 
                            />
                        ) : (
                            <img src={camera_icon} alt="Camera" />
                        )}
                    </label>
                        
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
                        <FilterButton onApply={setTagFilter} currentFilter={tagFilter} />
                    </div>

                                        <div className="video-grid">
                        {filteredVideos.length === 0 ? (
                            <p className="no-videos-text">No vlogs found matching your search.</p>
                        ) : (
                            filteredVideos.map((video) => (
                                <VideoCard 
                                    key={video._id} 
                                    video={video} 
                                    onLike={handleLike}
                                    onView={handleView}
                                    showStats={false}
                                    isOwner={true}                    
                                    onDeleteClick={setSelectedVideo}  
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