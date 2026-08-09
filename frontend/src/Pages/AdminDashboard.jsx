import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";

import {
    FaUsers,
    FaChalkboardTeacher,
    FaBell,
    FaUserGraduate
} from "react-icons/fa";

import "./AdminDashboard.css";

export default function AdminDashboard() {

    const navigate = useNavigate();

    const [open, setOpen] = useState(false);

    const [stats, setStats] = useState({
        students: 0,
        teachers: 0,
        notices: 0
    });

    const [students, setStudents] = useState([]);

    useEffect(() => {

        const token = localStorage.getItem("Token");
        const role = localStorage.getItem("role");

        if (!token || role !== "admin") {
            navigate("/login");
        }

    }, [navigate]);


    // ===============================
    // LOAD ADMIN STATS
    // ===============================

    useEffect(() => {

        fetch(`${process.env.REACT_APP_API_URL}/api/admin/stats`)
            .then(res => res.json())
            .then(data => {

                if (data.success) {

                    setStats({
                        students: data.students,
                        teachers: data.teachers,
                        notices: data.notices
                    });

                }

            })
            .catch(err => console.log(err));

    }, []);


    // ===============================
    // LOAD STUDENTS
    // ===============================

    useEffect(() => {

        fetch(`${process.env.REACT_APP_API_URL}/api/admin/students`)
            .then(res => res.json())
            .then(data => {

                if (data.success) {
                    setStudents(data.students);
                }

            })
            .catch(err => console.log(err));

    }, []);


    return (

        <div
            className={`dashboard-container ${
                open ? "sidebar-open" : ""
            }`}
        >

            <Sidebar
                open={open}
                setOpen={setOpen}
            />


            <div className="dashboard-content">

                <Topbar
                    title="Admin Dashboard"
                />


                {/* =========================
                    STAT CARDS
                ========================= */}

                <div className="admin-stats">

                    <div className="admin-stat-card">

                        <div className="admin-stat-icon">
                            <FaUserGraduate />
                        </div>

                        <div>
                            <span>Total Students</span>
                            <h2>{stats.students}</h2>
                        </div>

                    </div>


                    <div className="admin-stat-card">

                        <div className="admin-stat-icon">
                            <FaChalkboardTeacher />
                        </div>

                        <div>
                            <span>Total Teachers</span>
                            <h2>{stats.teachers}</h2>
                        </div>

                    </div>


                    <div className="admin-stat-card">

                        <div className="admin-stat-icon">
                            <FaBell />
                        </div>

                        <div>
                            <span>Total Notices</span>
                            <h2>{stats.notices}</h2>
                        </div>

                    </div>


                    <div className="admin-stat-card">

                        <div className="admin-stat-icon">
                            <FaUsers />
                        </div>

                        <div>
                            <span>Users</span>
                            <h2>
                                {stats.students + stats.teachers}
                            </h2>
                        </div>

                    </div>

                </div>


                {/* =========================
                    STUDENT TABLE
                ========================= */}

                <div className="admin-table-card">

                    <div className="table-header">

                        <div>

                            <h2>
                                Students
                            </h2>

                            <p>
                                Recently registered students
                            </p>

                        </div>

                        <button
                            onClick={() =>
                                navigate("/admin/students")
                            }
                        >
                            View All
                        </button>

                    </div>


                    <div className="table-wrapper">

                        <table>

                            <thead>

                                <tr>

                                    <th>Name</th>

                                    <th>Roll No</th>

                                    <th>Department</th>

                                    <th>Programme</th>

                                    <th>Semester</th>

                                    <th>Email</th>

                                </tr>

                            </thead>


                            <tbody>

                                {students.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan="6"
                                            className="empty-table"
                                        >
                                            No students found
                                        </td>

                                    </tr>

                                ) : (

                                    students
                                        .slice(0, 5)
                                        .map(student => (

                                            <tr
                                                key={student._id}
                                            >

                                                <td>
                                                    <strong>
                                                        {student.fullName}
                                                    </strong>
                                                </td>

                                                <td>
                                                    {student.rollNo || "-"}
                                                </td>

                                                <td>
                                                    {student.department || "-"}
                                                </td>

                                                <td>
                                                    {student.programme || "-"}
                                                </td>

                                                <td>
                                                    {student.semester || "-"}
                                                </td>

                                                <td>
                                                    {student.email || "-"}
                                                </td>

                                            </tr>

                                        ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );
}