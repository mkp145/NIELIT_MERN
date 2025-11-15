import './component.css';

export default function Footer() {
    return (
        <div className="foot-cont">
            <div className="links">
                <div className="q-links">
                    <h5>Quick Links</h5>
                    <ul style={{ listStyleType: "circle" }}>
                        <a href="/">
                            <li>About Us</li>
                        </a>
                        <a href="/">
                            <li>Contact Us</li>
                        </a>
                    </ul>
                </div>
                <div className="addr">
                    <h5>Contact</h5>
                    <p>NIELIT Ropar,
                        Main Campus, Bada Phull,
                        Rupnagar(Ropar), Punjab-140001</p>
                    <div id="addr-han">
                        <a href="/"><img src="Pics/facebook1.png" alt="" /></a>
                        <a href="/"><img src="Pics/insta.png" alt="" /></a>
                        <a href="/"><img src="Pics/Twitter.png" alt="" /></a>
                        <a href="/"><img src="Pics/Youtube.png" alt="" /></a>
                    </div>
                </div>
                <div className="gallery">
                    <h5>Gallery</h5>
                    <div className="gal-img">
                        <div className="col-1">
                            <img src="Pics/pic1.webp" alt="" />
                        </div>
                        <div className="col-2">
                            <img src="Pics/pic4.png" alt="" />
                        </div>
                        <div className="col-3">
                            <img src="Pics/pic5.webp" alt="" />
                        </div>
                        <div className="col-4">
                            <img src="Pics/pic6.webp" alt="" />
                        </div>
                        <div className="col-5">
                            <img src="Pics/pic7.webp" alt="" />
                        </div>
                        <div className="col-6">
                            <img src="Pics/pic8.webp" alt="" />
                        </div>
                    </div>
                </div>
            </div>
            <hr style={{ width: "95%", marginTop: "30px", color: "white" }} />
            <div className="copyright">
                <h6>&copy;DWIVEDI 2025, All Rights Reserved.</h6>
            </div>
        </div>
    );
}