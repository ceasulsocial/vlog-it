import { useState } from "react";
import { email_check  } from "../auth/authservice";
import { Link } from "react-router-dom";
import "../pagescss/ForgotPassword.css";
import Navbar from "../components/Navbar";
import mailicon from "../assets/mailicon.png";

export default function ForgotPassword(){
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if(!email){
            setError("Please type your email.");
            setSent(false);
            return;
        }
        setError("");

        try {
            const checked = await email_check(email);

            if(checked){
                setSent(true);
                setError("");
            }
        } catch (err) {
            setSent(false);
            setError(err.message || "Email not found.");
        }
    }
    return (
         <div className="page-layout forgot-password-page-layout">
           <Navbar />
            <div className = "tung-centerer"> 
                <div className="forgot-password-form">
                    <form onSubmit={handleSubmit}> 
                        <h1>Forgot password</h1>                
                        <div className="input_wrapper">
                            <img src={mailicon} alt="Mail" className="mail-icon-pass" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="E-mail"
                            />
                        </div>
                        <button type="submit">Send</button>
                        <div>
                            <h4>
                               <>Remembered it? <Link to="/signin">Sign in</Link>.</>
                            </h4>
                        </div>
                        {error && (
                        <div className="error-box-pass">
                            <p style={{ color: "white" }}>{error}</p>
                        </div>
                        )}
                        {sent && <p style={{ color: "white", textAlign: "center", marginTop: "16px" }}>Verification code sent!</p>}
                    </form>
                </div>
            </div>
         </div>
    );
}