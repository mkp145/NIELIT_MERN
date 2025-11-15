import './component.css';
import { bachelor_course, diploma_course, master_course } from "./course_data";

export default function Course() {
    return (
        <section className="Course_cont">
            {/* <i class="uil uil-facebook-f" style={{border:"2px black solid"}}></i>// Use icnos from here */}
            <div className="head-container">
                <div id="title">
                    <h2>Available Courses</h2>
                </div>
            </div>
            <div className="courses-data">

                <div className="Course_header">
                    <h5>NIELIT Deemed to be University Programs Offered (2025-26)</h5>
                </div>
                <div className="head-box">
                    <img src="https://i.postimg.cc/2SH5dTJp/Group-39.png" alt=""/>
                    <h4>MASTER DEGREE COURSES</h4>
                    <img style={{ marginLeft: "-5px" }} src="https://i.postimg.cc/25twSRC6/Group-40.png" alt=""/>
                </div>
                <table className="table-1 table_course">
                    <thead>
                        <tr>
                            <th>Course</th>
                            <th>Campus (No. of Available seats)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {master_course.map((course) => {
                            return (
                                <tr key={course.id} className={(course.id % 2) === 0 ? "tr-alternate" : ""}>
                                    <td>{course.name}</td>
                                    <td>{course.seat}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                <div className="head-box">
                    <img src="https://i.postimg.cc/2SH5dTJp/Group-39.png" alt=""/>
                    <h4>BACHELOR DEGREE COURSES</h4>
                    <img style={{ marginLeft: "-5px" }} src="https://i.postimg.cc/25twSRC6/Group-40.png" alt=""/>
                </div>
                <table className="table-2 table_course">
                    <thead>
                        <tr>
                            <th>Course</th>
                            <th>Campus (No. of Available seats)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bachelor_course.map((course) => {
                            return (
                                <tr key={course.id} className={(course.id % 2) === 0 ? "tr-alternate" : ""}>
                                    <td>{course.name}</td>
                                    <td>{course.seat}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                <div className="head-box">
                    <img src="https://i.postimg.cc/2SH5dTJp/Group-39.png" alt=""/>
                    <h4>DIPLOMA COURSES</h4>
                    <img style={{ marginLeft: "-5px" }} src="https://i.postimg.cc/25twSRC6/Group-40.png" alt=""/>
                </div>
                <table className="table-3 table_course">
                    <thead>
                        <tr>
                            <th>Course</th>
                            <th>Campus (No. of Available seats)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {diploma_course.map((course) => {
                            return (
                                <tr key={course.id} className={(course.id % 2) === 0 ? "tr-alternate" : ""}>
                                    <td>{course.name}</td>
                                    <td>{course.seat}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </section>
    );

}