import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../pagescss/VlogPage.css";
import Navbar from "../components/Navbar";
import magnifyicon from "../assets/magnifyicon.png";

export default function MainPage(){
    const navigate = useNavigate();


    return (
         <div className="page-layout main-page-layout">
            <Navbar />
            <div className = "tung-centerer"> {/* tung centerer is a class that is a tung centerer that centers the tung in the centerer */} 
                <div className="search-button">
                    <input
                        type="text"
                        placeholder="Search"
                    />
                    <img src={magnifyicon} alt="Filter" className="btn-icon" />
                </div>
                <div className="main-container">
                    <h1>VLOGURI IT</h1>
                </div>
                <div className="top-container">
                    <h1>MOST LIKED</h1>
                </div>
            </div>
         </div>
    );
}
