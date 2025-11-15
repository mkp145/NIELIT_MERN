import './component.css';
import { Link, useNavigate } from 'react-router-dom';

export default function Navabar() {
    const navigate = useNavigate();
    return (
            <nav className="navbar">
                <div className="nav-container">
                    <ul className="nav-links">
                        <li><Link to="/">HOME</Link></li>
                        <li><Link to="/about-us">ABOUT US</Link></li>
                        <li><Link to="/available-courses">AVAILABLE COURSES</Link></li>
                        <li><Link to="/contact-us">CONTACT US</Link></li>
                        <li><button onClick={()=>navigate('/login')} className='Login'>LOGIN</button></li>
                    </ul>
                </div>
            </nav>
    );
}