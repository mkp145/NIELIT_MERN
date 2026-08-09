import './Navbar.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar">

            <div className="nav-container">

                <div
                    className="menu-icon"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </div>

                <ul className={menuOpen ? "nav-links active" : "nav-links"}>

                    <li>
                        <Link to="/" onClick={() => setMenuOpen(false)}>
                            HOME
                        </Link>
                    </li>

                    <li>
                        <Link to="/about-us" onClick={() => setMenuOpen(false)}>
                            ABOUT US
                        </Link>
                    </li>

                    <li>
                        <Link to="/available-courses" onClick={() => setMenuOpen(false)}>
                            AVAILABLE COURSES
                        </Link>
                    </li>

                    <li>
                        <Link to="/contact-us" onClick={() => setMenuOpen(false)}>
                            CONTACT US
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/login"
                            className="Login"
                            onClick={() => setMenuOpen(false)}
                        >
                            LOGIN
                        </Link>
                    </li>

                </ul>

            </div>

        </nav>
    );
}