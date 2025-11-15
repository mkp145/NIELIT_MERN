import './component.css';
import { Link } from 'react-router-dom';

export default function Forgot_pass() {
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
                    <input type="email" placeholder="Email address" />
                    <div id="reset">
                        <Link to="/login" >
                            <h4>Reset password</h4>
                        </Link>
                        <img src='\Pics\Arrow3.png' alt='' style={{ width: "50px", height: "18px", marginBottom:"-2px", marginLeft:"10px"}} />
                    </div>
                </div>
            </div>
            <div className="copyright_forgot">
                <h6>&copy;Created by Prateek Dhar Dwivedi</h6>
            </div>
        </section>
    );
}