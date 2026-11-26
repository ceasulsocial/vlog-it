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
        
        if(!email){
            setError("Please type your E-mail.");
            return;
        }

        if(!password){
            setError("Please type your password.");
            return;
        }

        setError("");

        const user = await login(email, password);

        if(user){
            setLogged(true);
            setTimeout(() => navigate("/profile"), 1000);
        }else{
            setError("Invalid email or password");
            setLogged(false);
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