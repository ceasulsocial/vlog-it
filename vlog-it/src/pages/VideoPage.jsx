import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import xbutton from "../assets/xbutton.png"; 
import "../pagescss/VideoPage.css";

export default function VideoPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [video, setVideo] = useState(null);

    const timeAgo = (date) => { //fucked up
        const diff = Math.floor((new Date(date) - new Date()) / 1000);
        const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
        
        if (Math.abs(diff) < 60) return "Just now";
        if (Math.abs(diff) < 3600) return rtf.format(Math.round(diff / 60), 'minute');
        if (Math.abs(diff) < 86400) return rtf.format(Math.round(diff / 3600), 'hour');
        return rtf.format(Math.round(diff / 86400), 'day');
    };

    useEffect(() => {
        const fetchVideo = async () => {
            try {
                const response = await fetch(`http://127.0.0.1:5000/api/videos/${id}`);
                if (response.ok) {
                    setVideo(await response.json());
                    fetch(`http://127.0.0.1:5000/api/videos/view/${id}`, { method: "PUT" });
                } else {
                    navigate("/main");
                }
            } catch (err) {
                console.error(err);
            }
        };
        fetchVideo();
    }, [id, navigate]);

    if (!video) return <p style={{ color: "white", textAlign: "center", marginTop: "100px" }}>Loading...</p>;

    return (
        <div className="page-layout video-page-layout">
            <Navbar />
            <div className="tung-centerer">
                <div className="video-modal-container">
                    
                    <button className="close-video-btn" onClick={() => navigate(-1)}>
                        <img src={xbutton} alt="Close" />
                    </button>

                    <div className="video-player-wrapper">
                        <video src={video.videoUrl} controls />
                    </div>

                    <div className="video-details">
                        <div className="title-like-row">
                            <h1>{video.title}</h1>
                            <div className="like-display">
                                🐢 {video.likes ? video.likes.length : 0}
                            </div>
                        </div>

                        <div className="meta-row">
                            <span>{video.views || 0} views</span>
                            <span>{timeAgo(video.createdAt)}</span>
                            
                            {video.tags && video.tags.split(',').map((tag, index) => (
                                <span key={index} className="tag">{tag.trim()}</span>
                            ))}
                        </div>

                        <p className="full-description">{video.description}</p>

                        <div className="comments-section">
                            <h3>0 Comments</h3>
                            <p className="comment-input">Leave a comment...</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}