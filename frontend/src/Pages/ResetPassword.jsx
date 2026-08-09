import "./ResetPassword.css";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function ResetPassword() {

    const { token } = useParams();

    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {

        if (!password) {
            setMessage("Please enter a new password.");
            return;
        }

        try {

            setLoading(true);

            const res = await axios.post(
                `${process.env.REACT_APP_API_URL}/api/auth/reset-password/${token}`,
                {
                    password
                }
            );

            setMessage(res.data.message);

            setTimeout(() => {

                navigate("/login");

            }, 2000);

        } catch (err) {

            setMessage(
                err.response?.data?.message ||
                "Something went wrong."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <section className="reset-page">

            <div className="reset-card">

                <h2>Create New Password</h2>

                <input
                    type="password"
                    placeholder="New Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={() => {
                        console.log("Button clicked");
                        handleSubmit();
                    }}
                    disabled={loading}
                >
                    {loading ? "Updating..." : "Update Password"}
                </button>

                {message &&

                    <div className="msg">
                        {message}
                    </div>

                }

            </div>

        </section>

    );

}