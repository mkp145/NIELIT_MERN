import "./component.css";
import { campusesHead, campusesCordinators } from "./course_data";

export default function Contact() {
  return (
    <div className="contact-container">

      <div id="contact_subhead">
        <h4>Contact Us</h4>
      </div>

      <div className="contact_campus_head_cont">

        <div className="contact-item">
          <h5>NIELIT Deemed to be University - Campus Heads</h5>

          {campusesHead.map((campus, index) => (
            <p key={index}>
              <strong>{campus.name}</strong><br />
              {campus.contact}<br />
              {campus.phone}
            </p>
          ))}
        </div>

        <div className="contact-item">
          <h5>NIELIT Deemed to be University - Campus Coordinators</h5>

          {campusesCordinators.map((campus, index) => (
            <div key={index} className="campus-block">
              <strong>{campus.campus}</strong>

              {campus.contacts.map((person, i) => (
                <p key={i}>
                  {person.name}<br />
                  {person.phone}
                </p>
              ))}
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}