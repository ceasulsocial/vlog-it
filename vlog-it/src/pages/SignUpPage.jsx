import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../auth/authservice";
import "../pagescss/SignUpPage.css";
import Navbar from "../components/Navbar";
import mail_icon from "../assets/mailicon.png"; 
import lock_icon from "../assets/lockicon.png";
import phone_icon from "../assets/phoneicon.png";
import person_icon from "../assets/personicon.png";

export default function SignUpPage(){
    const [email, setEmail] = useState("");
    const [confirm_password, setConfirm_password] = useState("");
    const [name, setName] = useState("");
    const [telephone, setTelephone] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [logged, setLogged] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if(!name){
            setError("Please write your name.");
            return;
        }

        if(!telephone){
            setError("Please write your phone number.");
            return;
        }

        let phoneLen = telephone.length;
        let i;

        for(i = 0; i < phoneLen; ++i){
            if(telephone[i] <= '0' || telephone[i] >= '9'){
                setError("Phone number is invalid");
                return;
            }
        }

        if(!email){
            setError("Please write your email.");
            return;
        }

        if(!password){
            setError("Please write your password.");
            return;
        }

        if(password !== confirm_password){
            setError("Passwords do not match.");
            return;
        }

        setError("");

        try {
            await register(name, email, telephone, password);
            setLogged(true);
            setTimeout(() => navigate("/dashboard"), 1000);
        } catch (err) {
            setError(err.message || "Registration failed");
        }
    }
    return (
         <div className="page-layout sign-up-page-layout">
            <Navbar />
            <div className = "tung-centerer"> 
                <div className="sign-up-form">
                    <form onSubmit={handleSubmit}> 
                        <h1>Pregatit sa devii influencer IT?</h1>                
                        
                        <div className="input_wrapper">
                            <img src={person_icon} alt="Name" className="mail-icon" />
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Full name"
                            />
                        </div>
                        
                        <div className="input_wrapper">
                            <img src={phone_icon} alt="Phone" className="mail-icon" />
                            <input
                                type="tel"
                                value={telephone}
                                onChange={(e) => setTelephone(e.target.value)}
                                placeholder="Telephone"
                            />
                        </div>
                        
                        <div className="input_wrapper">
                            <img src={mail_icon} alt="Email" className="mail-icon" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="E-mail"
                            />
                        </div>
                        
                        <div className="input_wrapper">
                            <img src={lock_icon} alt="Password" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                            />
                        </div>
                        
                        <div className="input_wrapper">
                            <img src={lock_icon} alt="Confirm Password" />
                            <input
                                type="password"
                                value={confirm_password}
                                onChange={(e) => setConfirm_password(e.target.value)}
                                placeholder="Confirm password"
                            />
                        </div>
                        
                        <p>{logged ? "You are logged in! Redirecting..." : ""}</p>
                        <button type="submit">Sign Up</button>
                        
                    {error && (
                    <div className="error-box-signup">
                        <p style={{ color: "white" }}>{error}</p>
                    </div>
                    )}
                    </form>
                </div>
            </div>
         </div>
    );
}