import "./Forgot.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Forgot_pass() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleReset = async () => {

        if (!email.trim()) {
            setSuccess(false);
            setMessage("Please enter your email.");
            return;
        }

        try {
            setLoading(true);

            const res = await axios.post(
                `${process.env.REACT_APP_API_URL}/api/auth/forgot-password`,
                { email }
            );

            setSuccess(true);
            setMessage(res.data.message);

            // Redirect after 3 seconds
            setTimeout(() => {
                navigate("/login");
            }, 3000);

        } catch (err) {

            setSuccess(false);

            setMessage(
                err.response?.data?.message ||
                "Failed to send email."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <section>

            <div className="forgot-block">

                <div id="title">
                    <h2>Forgotten Password?</h2>
                </div>

                <div className="forgot-card">

                    <div id="title">
                        <h4>Reset your password</h4>
                    </div>

                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <button
                        id="reset"
                        onClick={handleReset}
                        disabled={loading}
                    >
                        {loading ? "Sending..." : "Reset Password"}
                    </button>

                    {message && (
                        <div className={success ? "success-message" : "error-message"}>
                            {message}
                        </div>
                    )}

                </div>

            </div>

            <div className="copyright_forgot">
                <h6>&copy; Created by Prateek Dhar Dwivedi</h6>
            </div>

        </section>
    );
}