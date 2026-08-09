import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Login.css";

export default function Login() {
     console.log("LOGIN COMPONENT LOADED");
    const navigate = useNavigate();

    const [userId, setUserId] = useState("");
    const [password, setPassword] = useState("");

    const getData = async () => {
        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    userId,
                    password,
                }),
            });

            const login_res = await response.json();

            if (response.ok && login_res.auth) {
                localStorage.setItem("Token", login_res.auth);
                localStorage.setItem("role", login_res.role);
                localStorage.setItem("userId", login_res.userId);

                switch (login_res.role) {
                    case "teacher":
                        navigate("/teacher/dashboard");
                        break;

                    case "student":
                        navigate("/dashboard");
                        break;

                    case "admin":
                        navigate("/admin/dashboard");
                        break;

                    default:
                        navigate("/");
                }
            } else {
                alert(login_res.message || "Invalid User ID or Password");
            }
        } catch (error) {
            console.error(error);
            alert("Unable to connect to server.");
        }
    };

    return (
        <section className="bg_color_login">
            <div className="login">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        getData();
                    }}
                >
                    <h4>LOGIN TO NIELIT PORTAL</h4>

                    <h6>Enter your credentials to access your account</h6>

                    <div className="userd">
                        <h5>User ID</h5>

                        <input
                            type="text"
                            value={userId}
                            autoComplete="username"
                            onChange={(e) => setUserId(e.target.value)}
                            placeholder="Enter User ID"
                        />

                        <h5>Password</h5>

                        <input
                            type="password"
                            value={password}
                            autoComplete="current-password"
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter Password"
                        />

                        <div className="forgot-link" style={{marginLeft:"6px", marginTop: "10px"}}>
                            <Link to="/login/forgot-password">
                                Forgot Password?
                            </Link>
                        </div>

                        <button className="Logi" type="submit">
                            LOGIN
                        </button>
                    </div>
                </form>
            </div>

            <div className="copyright_login">
                <h6>&copy; Created by Prateek Dhar Dwivedi</h6>
            </div>
        </section>
    );
}