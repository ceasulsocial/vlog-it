import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./VideoCard.css";

export default function VideoCard({ video, onLike, showStats = true }) {
    const navigate = useNavigate();
    const [isLiked, setIsLiked] = useState(false); 

    const handleLikeClick = (e) => {
        e.stopPropagation(); 
        setIsLiked(!isLiked);
        onLike(video._id);
    };

    return (
        <div className="video-card" onClick={() => navigate(`/video/${video._id}`)}>
            
            <div className="video-thumbnail">
                <video 
                    src={`${video.videoUrl}#t=0.1`} 
                    preload="metadata"
                />
            </div>
            
            <div className="video-info">
                <div className="video-title-row">
                    <h3>{video.title}</h3>
                    
                    {showStats && (
                        <button 
                            className="like-btn" 
                            onClick={handleLikeClick}
                        >
                            🐢 {video.likes ? video.likes.length : 0}
                        </button>
                    )}
                </div>
                
                <div className="video-meta-row">
                    <span>Views: {video.views || 0}</span>
                    {showStats && (
                        <span>{video.tags ? `Tags: ${video.tags}` : "Tags: NONE"}</span>
                    )}
                </div>
            </div>
        </div>
    );
}