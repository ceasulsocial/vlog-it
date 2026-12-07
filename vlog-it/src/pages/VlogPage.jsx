import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../pagescss/VlogPage.css";
import Navbar from "../components/Navbar";
import magnifyicon from "../assets/magnifyicon.png";
import VideoCard from "../components/VideoCard"; 
import FilterButton from "../components/FilterButton";

export default function VlogPage(){
    const navigate = useNavigate();
    const [videos, setVideos] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [tagFilter, setTagFilter] = useState("");

    useEffect(() => {
        const fetchAllVideos = async () => {
            try {
                const response = await fetch("http://127.0.0.1:5000/api/videos/all");
                if (response.ok) {
                    setVideos(await response.json());
                }
            } catch (err) {
                console.error("Failed to load feed", err);
            }
        };

        fetchAllVideos();
    }, []);

    const handleLike = async (videoId) => {
        const token = localStorage.getItem("token");
        if (!token) return navigate("/signin");

        try {
            const response = await fetch(`http://127.0.0.1:5000/api/videos/like/${videoId}`, {
                method: "PUT",
                headers: { "Authorization": `Bearer ${token}` }
            });
            const data = await response.json();
            if (response.ok) {
                setVideos(videos.map(v => v._id === videoId ? { ...v, likes: data.likes } : v));
            }
        } catch (err) { console.error(err); }
    };

    const handleView = async (videoId) => {
        try {
            const response = await fetch(`http://127.0.0.1:5000/api/videos/view/${videoId}`, {
                method: "PUT"
            });
            const data = await response.json();
            
            if (response.ok) {
                setVideos(videos.map(v => v._id === videoId ? { ...v, views: data.views } : v));
            }
        } catch (err) { console.error(err); }
    };

    const filteredVideos = videos.filter(video => {
        const textMatch = video.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          video.description?.toLowerCase().includes(searchTerm.toLowerCase());
        
        let tagMatch = true;
        if (tagFilter) {
            const searchTags = tagFilter.toLowerCase().split(" ").filter(tag => tag.trim() !== "");
            const videoTags = video.tags ? video.tags.toLowerCase().split(",").map(t => t.trim()) : [];
            tagMatch = searchTags.some(st => videoTags.some(vt => vt.includes(st)));
        }

        return textMatch && tagMatch;
    });

    const mostLikedVideos = [...filteredVideos]
        .sort((a, b) => (b.likes?.length || 0) - (a.likes?.length || 0))
        .slice(0, 3);

    return (
         <div className="page-layout main-page-layout">
            <Navbar />
            <div className = "tung-centerer"> 
                
                <div className="search-button">
                    <input
                        type="text"
                        placeholder="Search titles or descriptions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <img src={magnifyicon} alt="Search" className="btn-icon" />
                </div>

                <div className="main-container">
                    <h1>VLOGURI IT</h1>
                    <div className="filter-wrapper">
                        <FilterButton onApply={(val) => setTagFilter(val)} currentFilter={tagFilter} />
                    </div>
                    
                    <div className="video-grid">
                        {filteredVideos.length === 0 ? (
                            <p style={{ color: "white" }}>No videos found matching your search.</p>
                        ) : (
                            filteredVideos.map((video) => (
                                <VideoCard 
                                    key={video._id} 
                                    video={video} 
                                    onLike={handleLike}
                                    onView={handleView}
                                />
                            ))
                        )}
                    </div>
                </div>

                <div className="top-container">
                    <h1>MOST LIKED</h1>
                    <div className="video-grid top-liked-grid">
                        {mostLikedVideos.length === 0 ? (
                            <p style={{ color: "white" }}>No likes yet.</p>
                        ) : (
                            mostLikedVideos.map((video) => (
                                <VideoCard 
                                    key={video._id} 
                                    video={video} 
                                    onLike={handleLike}
                                    onView={handleView}
                                />
                            ))
                        )}
                    </div>
                </div>

            </div>
         </div>
    );
}