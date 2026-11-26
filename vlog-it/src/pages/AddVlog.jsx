import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../pagescss/AddVlog.css";
import Navbar from "../components/Navbar";
import clip from "../assets/clip.png";
import xbutton from "../assets/xbutton.png";

export default function MainPage(){
    const navigate = useNavigate();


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
                                    // Handle the file here
                                    const file = e.target.files[0];
                                    console.log(file);
                                }} 
                            />
                            <img src={clip} alt="Upload" className="upload-icon" />
                            Upload video
                        </label>
                    </div>
                    <div className="inputs-container">
                        <div className="input-wrapper">
                            <input
                                type="text"
                                placeholder="Video name:"  
                            />
                        </div>
                        <div className="input-wrapper">
                            <input
                                type="text"
                                placeholder="Description:"  
                            />
                        </div>
                        <div className="input-wrapper">
                            <input
                                type="text"
                                placeholder="Tags:"  
                            />
                        </div>
                    </div>
                    <div className="button-container-post">
                        <button className="box-profile-button">Post vlog</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
