import './App.css';
import Navabar from './Components/Navbar';
import Header from './Components/Header';
import Footer from './Components/Footer';
import { Link } from "react-router-dom";

function App() {
  return (<>
    <Header />
    <Navabar />
    {/*Image show */}
    <div className="InstiImag">
      <img className="InImg" src="/Pics/NIELIT-img.jpg" alt="" />
    </div>
    {/*Image show ends*/}

    {/*Courses cards*/}
    <div className="courses-container">
      <div className="courses-heading">
        <br/>
        <p style={{ fontSize: "32px" }}>Ready to Transform your Future?</p>
        <p style={{ fontSize: "24px" }}>NIELIT(Deemed to be University)</p>
        <p style={{ fontSize: "20px" }}>launches academic programmes for session 2025-26</p>
      </div>
      <div className="courses">
        <div className="col1">
          <div className="cards">
            <Link to="/">
              <img src="Pics/t1.jpg" alt='' />
              <h5 id="ctext">M.Tech. Artificial Intelligence and Machine Learning</h5>
            </Link>
          </div>

          <div className="cards">
            <Link to="/">
              <img src="Pics/t5.jpg" alt='' />
              <h5 id="ctext">M.Tech. in Automotive Electronics</h5>
            </Link>
          </div>

          <div className="cards">
            <Link to="/">
              <img src="Pics/t6.jpg" alt='' />
              <h5 id="ctext">M.Tech. Data Engineering</h5>
            </Link>
          </div>

          <div className="cards">
            <Link to="/">
              <img src="Pics/t77-1.jpg" alt='' />
              <h5 id="ctext">M.Tech. in Cyber Forensics and Information Security</h5>
            </Link>
          </div>

          <div className="cards">
            <Link to="/">
              <img src="Pics/hh.jpg" alt='' />
              <h5 id="ctext">M.Tech. in IoT and Sensor Systems</h5>
            </Link>
          </div>
        </div>

        <div className="col2">
          <div className="cards">
            <Link to="/">
              <img src="Pics/ttt3.jpg" alt='' />
              <h5 id="ctext">B. Tech. in Computer Science Engineering with AI & ML</h5>
            </Link>
          </div>

          <div className="cards">
            <Link to="/">
              <img src="Pics/ttt.jpg" alt='' />
              <h5 id="ctext">Ph. D. in Electronics and Engineering</h5>
            </Link>
          </div>

          <div className="cards">
            <Link to="/">
              <img src="Pics/t88.jpg" alt='' />
              <h5 id="ctext">Ph. D. in Computer Science and Application</h5>
            </Link>
          </div>
        </div>
      </div>
      <br /><br /><br />
    </div>
    {/*Courses cards ends*/}

    {/*Facilities col*/}
    <div className="fac-contain">
      <div className="left-bar">
        <div className="col-img-l">
          <img src="Pics/img-col-1.png" alt='' />
        </div>
        <div className="col-txt-l">
          <h5>SMART Lab</h5>
          <p>A first-of-its-kind Virtual Prototyping Lab (SMART Lab), developed under the Chips to Start-up (C25)
            program at NIELIT. The SMART remote lab facility is available 24x7 & the students, researchers can
            access the facility, anytime and anywhere. It is a platform to skill youths in VLSI/Embedded
            System/Electronic Product Design domain.</p>
        </div>
      </div>
      <hr />
      <div className="right-bar">
        <div className="col-img-r">
          <img src="Pics/img-col.png" alt='' />
        </div>
        <div className="col-txt-r">
          <h5>Cyber Forensics Lab
          </h5>
          <p>Cyber Forensics R&D Lab is a state-of-the-art facility, among the few in the country equipped with an
            advanced forensics data center. With expertise in handling over 600 cyber-crime cases, the lab
            provides crucial technical support to law enforcement agencies.</p>
        </div>
      </div>
      <hr />
      <div className="left-bar">
        <div className="col-img-l">
          <img src="Pics/img-col-2.png" alt='' />
        </div>
        <div className="col-txt-l">
          <h5>NIELIT Virtual Academy</h5>
          <p>NIELIT Virtual Academy extends the reach of NIELIT across India, bridging the urban-rural divide. It
            offers affordable, anytime-anywhere learning through modern digital technologies. The platform
            provides an AI-enabled immersive learning experience, tailored to the needs of students,
            professionals, and organizations. Leveraging technology and psychology, it adapts to evolving
            educational demands.</p>
        </div>
      </div>
      <hr />
      <div className="right-bar">
        <div className="col-img-r">
          <img src="Pics/img-col-3.png" alt='' />
        </div>
        <div className="col-txt-r">
          <h5>ICSAS App</h5>
          <p>Initiatives for Cyber Security Aware Society (ICSAS), a mobile app, is available in 16 Indian and 7
            international languages i.e. French, Spanish, German, Russian, Mandarin, Arabic & Bahasa Indonesia.
            It offers cybersecurity learning resources, interactive games, quizzes, and practical tools like
            e-certificates. The app also provides easy cyber incident reporting with GeoLocation to locate
            nearby police stations, network carriers, and bank helplines.</p>
        </div>
      </div>
    </div>
    {/*Facilities col ends*/}
    <Footer />
  </>
  );
}

export default App;
