import { useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/vlogitlogo.png";
import logoText from "../assets/vlogText.png";
import "./Navbar.css"; // We will create this next

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <header>
            <div className="logo-container">
                <button
                    onClick={() => navigate('/main-page')}>
                    <img src={logoText} alt="Logo Text" className="logo-text" />
                    <img src={logo} alt="Logo" className="logo" />
                </button>
            </div>
            <div className="header-buttons">
                <button 
                    className={location.pathname === "/search" ? "active" : ""} 
                    onClick={() => navigate("/search")}>
                    Search
                </button>
                
                <button 
                    className={location.pathname === "/signin" || location.pathname === "/forgot-password" ? "active" : ""} 
                    onClick={() => navigate("/signin")}>
                    Login
                </button>
                
                <button 
                    className={location.pathname === "/signup" ? "active" : ""} 
                    onClick={() => navigate("/signup")}>
                    Register
                </button> 
            </div>
        </header>
    );
}