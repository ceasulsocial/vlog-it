import { useState } from "react";
import { login } from "../auth/authservice";
import { useNavigate, Link } from "react-router-dom";
import "../pagescss/SignInPage.css";
import Navbar from "../components/Navbar";
import lockicon from "../assets/lockicon.png";
import mailicon from "../assets/mailicon.png";

export default function SignInPage(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [logged, setLogged] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("locked in bruh"); 

        if(!email || !password){
            setError("Please fill in all fields.");
            return;
        }

        setError("");

        try {
            console.log("Sending fetch request...");
            const response = await fetch("http://127.0.0.1:5000/api/auth/login", {                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();
            console.log("Backend Response:", data);

            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                setLogged(true);
                setTimeout(() => {
                    navigate("/profile");
                    window.location.reload(); // <--- This forces the Navbar to update instantly
                }, 1000);
            } else {
                setError(data.message || "Invalid credentials");
            }
        } catch (err) {
            console.log("CRASH LOG:", err);
            setError("Cannot connect to server.");
        }
    }
    return (
         <div className="page-layout sign-in-page-layout">
            <Navbar />
            <div className = "tung-centerer"> {/* tung centerer is a class that is a tung centerer that centers the tung in the centerer */}
                <div className="sign-in-form">
                    <form onSubmit={handleSubmit}> 
                        <h1>Bine ai revenit <br /> Influencer IT!</h1> 
                        <div className="input_wrapper">
                            <img src={mailicon} alt="Mail" className="mail-icon" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="E-mail"
                            />
                        </div>
  
                        <div className="input_wrapper">
                            <img 
                                src={lockicon} 
                                alt="Lock" 
                                style={{ width: '28px', height: '32px' }}
                            />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                            />
                        </div>

                        <p>
                            {logged ? "You are logged in! Redirecting..." : ""}
                        </p>
                        
                        <button type="submit">Log In</button>
                        
                        <div>
                            <h3>
                                <Link to="/forgot-password">Forgot password?</Link>
                            </h3>
                        </div>
                        
                        <div>
                            <h4>
                               <>No account? Press here to <Link to="/signup">sign up</Link>.</>
                            </h4>
                        </div>

                    {error && (
                    <div className="error-box">
                        <p style={{ color: "white" }}>{error}</p>
                    </div>
                    )}
                    </form>
                </div>
            </div>
         </div>
    );
}