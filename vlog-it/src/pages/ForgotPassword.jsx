import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../auth/authservice";
import "../pagescss/ForgotPassword.css";
import logo from "../assets/vlogitlogo.png";
import logoText from "../assets/vlogText.png";

export default function ForgotPassword(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [logged, setLogged] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if(!email){
            setError("email bro");
            return;
        }

        if(!password){
            setError("password bro");
            return;
        }

        setError("");

        const user = await login(email, password);

        if(user){
            setLogged(true);
            setTimeout(() => navigate("/dashboard"), 1000);
        }else{
            setError("Invalid email or password");
            setLogged(false);
        }
    }
    return (
         <div className="page-layout">
            <header>
                <div className="logo-container">
                    <img src={logoText} alt="Logo Text" className="logo-text" />
                    <img src={logo} alt="Logo" className="logo" />
                </div>
                <div className="header-buttons">
                    <button onClick={() => navigate("/search")}>Search</button>
                    <button onClick={() => navigate("/signin")}>Login</button>
                    <button onClick={() => navigate("/signup")}>Register</button> 
                </div>
            </header>
            <div className = "tung-centerer"> {/* tung centerer is a class that is a tung centerer that centers the tung in the centerer */}
                <div className="forgot-password-form">
                    <form onSubmit={handleSubmit}> 
                        <h2>
                            <h1>Forgot password</h1>                
                        </h2>
                        
                        <div>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="E-mail"
                            />
                        </div>
                        <button type="submit">Send</button>
                        {error && <p style={{ color: "red" }}>{error}</p>}
                    </form>
                </div>
            </div>
         </div>
    );
}
