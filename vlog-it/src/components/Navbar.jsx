import { useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/vlogitlogo.png";
import logoText from "../assets/vlogText.png";
import "./Navbar.css"; // We will create this next

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const isAuthPage = ["/signin", "/signup", "/forgot-password"].includes(location.pathname);
    const isAccountButtonActive = isAuthPage
        ? location.pathname === "/signin" || location.pathname === "/forgot-password"
        : location.pathname === "/profile";

    return (
        <header>
            <div className="logo-container">
                <button
                    onClick={() => navigate('/main')}>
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
                    className={isAccountButtonActive ? "active" : ""}
                    onClick={() => navigate(isAuthPage ? "/signin" : "/profile")}>
                    {isAuthPage ? "Login" : "Profile"}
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