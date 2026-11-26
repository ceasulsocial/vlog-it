import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../pagescss/ProfilePage.css";
import Navbar from "../components/Navbar";
import camera_icon from "../assets/camera_icon.png";
import filter_icon from "../assets/filter_icon.png";

export default function MainPage(){
    const navigate = useNavigate();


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
                            <h1>username</h1>
                            <div className="profile-stats">
                                <h4>Subscribers: 1000</h4>
                                <button className="box-profile-button" onClick={() => navigate("/dashboard")}>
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
                    {/* {error && (
                    <div className="error-box">
                        <p style={{ color: "white" }}>{error}</p>
                    </div>
                    )} */}
                </div>
            </div>
         </div>
    );
}
