import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./VideoCard.css";

export default function VideoCard({ video, onLike, onView, showStats = true, isOwner = false, onDeleteClick }) {
    const navigate = useNavigate();
    
    const currentUser = JSON.parse(localStorage.getItem("user"));
    const initialLikedState = video.likes?.includes(currentUser?.id) || false;
    
    const [isLiked, setIsLiked] = useState(initialLikedState);
    const hasViewed = useRef(false); 

    const handleLikeClick = (e) => {
        e.stopPropagation();
        if (!currentUser) return navigate("/signin");
        setIsLiked(!isLiked);
        onLike(video._id);
    };

    const handlePlay = () => {
        if (!hasViewed.current) {
            hasViewed.current = true;
            onView(video._id);
        }
    };

    return (
        <div className="video-card" onClick={() => navigate(`/video/${video._id}`)}>
            <div className="video-thumbnail">
                <video 
                    src={`${video.videoUrl}#t=0.1`} 
                    preload="metadata"
                    onPlay={handlePlay}
                />
            </div>
            
            <div className="video-info">
                <div className="video-title-row">
                    <h3>{video.title}</h3>
                    
                    {/* ADDED: The three dots button for the owner */}
                    {isOwner && (
                        <button 
                            className="three-dots-btn" 
                            onClick={(e) => {
                                e.stopPropagation(); // Prevents going to video page
                                onDeleteClick(video); // Triggers the modal in ProfilePage
                            }}
                        >
                            ⋮
                        </button>
                    )}
                    
                    {!isOwner && showStats && (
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
                
                {showStats && (
                    <div className="video-stats-row">
                    </div>
                )}
            </div>
        </div>
    );
}