import { useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/vlogitlogo.png";
import logoText from "../assets/vlogText.png";
import "./Navbar.css";

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    
    const isLoggedIn = !!localStorage.getItem("token");     
    const isAccountButtonActive = location.pathname === "/profile" || location.pathname === "/signin";

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/signin");
    };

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
                
                {isLoggedIn ? (
                    <>
                        <button 
                            className={isAccountButtonActive ? "active" : ""}
                            onClick={() => navigate("/profile")}>
                            Profile
                        </button>
                        <button onClick={handleLogout}>
                            Log Out
                        </button>
                    </>
                ) : (
                    <>
                        <button 
                            className={isAccountButtonActive ? "active" : ""}
                            onClick={() => navigate("/signin")}>
                            Login
                        </button>
                        <button 
                            className={location.pathname === "/signup" ? "active" : ""} 
                            onClick={() => navigate("/signup")}>
                            Register
                        </button>
                    </>
                )}
            </div>
        </header>
    );
}