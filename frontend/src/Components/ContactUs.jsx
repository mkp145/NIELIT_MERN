import './component.css';
import { campusesHead, campusesCordinators } from './course_data';

export default function Contact() {
    return (<>
        <div className="head-container">
            <div id="title">
                <h2>Contact Us</h2>
            </div>
        </div>
        <div className="contact-container">
            <div id="contact_subhead">
                <h4>NIELIT Deemed to be University - Campus Heads
                </h4>
            </div>
            <div className="contact_campus_head_cont">
                {campusesHead.map((campus, index) => (
                    <div className="contact-item" key={index}>
                        <h5>{campus.name}</h5>
                        <p>{campus.contact}<br />{campus.phone}</p>
                    </div>
                ))}
            </div>
        </div>
        <div className="contact-container">
            <div id="contact_subhead">
                <h4>NIELIT Deemed to be University - Campus Coordinators
                </h4>
            </div>
            <div className="contact_campus_head_cont">
                {campusesCordinators.map((campus, index) => (
                    <div className="contact-item" key={index}>
                        <h5>{campus.campus}</h5>
                        {campus.contacts.map((person, i) => (
                            <p key={i}>{person.name}<br />{person.phone}</p>
                        ))}
                    </div>
                ))}
            </div>
        </div>

    </>
    );
}

