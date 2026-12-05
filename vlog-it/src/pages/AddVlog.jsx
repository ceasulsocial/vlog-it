import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../pagescss/AddVlog.css";
import Navbar from "../components/Navbar";
import clip from "../assets/clip.png";
import xbutton from "../assets/xbutton.png";
import { supabase } from "../supabaseClient"; 

export default function AddVlog(){
    const navigate = useNavigate();
    
    const [videoFile, setVideoFile] = useState(null);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleUpload = async () => {
        if (!videoFile) {
            setError("Please select a video file first.");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const fileName = `${Date.now()}_${videoFile.name}`;
            
            const { data: uploadData, error: uploadError } = await supabase.storage
                .from('vlogs')
                .upload(fileName, videoFile);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('vlogs')
                .getPublicUrl(fileName);

            const token = localStorage.getItem("token");
            const response = await fetch("http://127.0.0.1:5000/api/videos/save", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ 
                    title: title || "Untitled Vlog", 
                    description: description || "No description", 
                    videoUrl: publicUrl 
                })
            });

            const data = await response.json();

            if (response.ok) {
                navigate("/profile");
            } else {
                setError(data.message || "Failed to save video to database");
            }
        } catch (err) {
            console.error(err);
            setError(err.message || "Failed to upload video");
        } finally {
            setLoading(false);
        }
    };

    return (
         <div className="page-layout add-vlog-page-layout">
            <Navbar />
            <div className = "tung-centerer"> {/* tung centerer is a class that is a tung centerer that centers the tung in the centerer */}
                <div className="profile-container">
                    <div className="close-page">
                        <button className="close-button" onClick={() => navigate("/profile")}>
                            <img src={xbutton} alt="Close" className="close-icon" />
                        </button>
                    </div>
                    <div className="upload-container"> 
                        <label className="upload-button">
                            <input 
                                type="file" 
                                accept="video/*" 
                                style={{ display: "none" }} 
                                onChange={(e) => {
                                    setVideoFile(e.target.files[0]);
                                }} 
                            />
                            <img src={clip} alt="Upload" className="upload-icon" />
                            {videoFile ? videoFile.name : "Upload video"}
                        </label>
                    </div>
                    <div className="inputs-container">
                        <div className="input-wrapper">
                            <input
                                type="text"
                                placeholder="Video name:"  
                                value={title}
                                onChange={(e) => setTitle(e.target.value)} 
                            />
                        </div>
                        <div className="input-wrapper">
                            <input
                                type="text"
                                placeholder="Description:"  
                                value={description}
                                onChange={(e) => setDescription(e.target.value)} 
                            />
                        </div>
                        <div className="input-wrapper">
                            <input
                                type="text"
                                placeholder="Tags:"  
                            />
                        </div>
                    </div>

                    {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

                    <div className="button-container-post">
                        <button className="box-profile-button" onClick={handleUpload} disabled={loading}>
                            {loading ? "Uploading..." : "Post vlog"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}