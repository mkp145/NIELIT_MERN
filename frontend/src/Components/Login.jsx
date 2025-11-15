import { Link, useNavigate } from 'react-router-dom';
import './component.css';
import { useState } from 'react';
// imoirt correctlyimport { Navigate } from 'react-router-dom';
export default function Login() {

    const navigate = useNavigate();
    const [userId, setUserId] = useState("");
    const [password, setPassword] = useState("");

    const getData = async (e) => {
        let login_res = await fetch('http://localhost:5000/login', {
            method: 'POST',
            body: JSON.stringify({ userId, password }),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        login_res = await login_res.json();
        if (login_res.auth) {
            localStorage.setItem('Token', JSON.stringify(login_res.auth));
            navigate("/")
        }
        else {
            alert("Kindly enter correct details");
        }
    }

    // // For adding the dash board finftion
    // const dash = async () => {
    //     let dash_verify = await fetch('http://localhost:5000/login/stddashboard', {
    //         headers: {
    //             authorization: JSON.parse(localStorage.getItem('Token'))
    //         }
    //     });

    //     dash_verify = await dash_verify.json();
    //     //User VERIFIED NOW U CAN SO WHATEVER VIDEO 34
    // }

    // const logout = ()=>{
    //     localStorage.clear();
    //     navigate("/login");
    // }

    return (
        <section className="bg_color_login" style={{ backgroundColor: "#fafafd" }}>
            <div className="login">
                <form >
                    <h4>LOGIN TO NEILIT PORTAL</h4>
                    <h6>Enter your credentials to access your account</h6>
                    <div className="userd">

                        <h5>User Id</h5>
                        <input type="text" value={userId} autoComplete="username" onChange={(e) => setUserId(e.target.value)} />

                        <h5>Password</h5>
                        <input type="password" value={password} autoComplete="current-password" onChange={(e) => setPassword(e.target.value)} />

                        <Link to="/login/forgot-password">
                            <h6 style={{ textAlign: "left", marginTop: "10px" }}>Forgot Password?</h6>
                        </Link>

                        <button className="Logi" type="button" onClick={getData} >LOGIN</button>
                    </div>
                </form>
            </div>
            <div className="copyright_login">
                <h6>&copy;Created by Prateek Dhar Dwivedi</h6>
            </div>
        </section>

    );
}