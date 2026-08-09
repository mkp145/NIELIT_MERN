import './component.css';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';

export default function Header() {
    return (
        <Container fluid style={{ padding: 0 }} >
            <div className="banner">
                <div className="logo-section" style={{ paddingLeft: "40px" }}>
                    <Link to='/' style={{ all: "unset" }}>
                        <img src="\Pics\ndu-logo.jpeg" alt="Website Logo" className="logo" />
                    </Link>
                    <div className="logo-text">
                        <p style={{ paddingTop: "0px", paddingBottom: "2px" }}>राष्ट्रीय इलेक्ट्रॉनिकी एवं सूचना प्रौद्योगिकी संस्थान
                            <br />
                        </p>
                        <p>
                            National Institute of Electronics & Information Technology
                            <br />
                            <b>(DEEMED TO BE UNIVERSITY - Under Distinct Category)</b>
                        </p>
                    </div>
                </div>
                <div className="emblem-section" style={{ paddingRight: "40px" }}>
                    <div className="emblem-text">
                        <p>Ministry of Electronics & Information Technology
                            <br />
                            Government of India
                        </p>
                    </div>
                    <div className="emblem">
                        <img src="\Pics\Emblem.png" alt="Indian Emblem" className="emblem-image" />
                    </div>
                </div>
            </div>
            <hr />
        </Container>
    );
}