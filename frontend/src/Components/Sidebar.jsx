import "../Pages/Dashboard.css";

import {
    FaHome,
    FaUser,
    FaBook,
    FaCalendarCheck,
    FaClipboardList,
    FaMoneyBillWave,
    FaBell,
    FaBookOpen,
    FaClock,
    FaSignOutAlt,
    FaChalkboardTeacher,
    FaUsers,
    FaCalendarAlt,
    FaChartBar
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function Sidebar({ open, setOpen }) {

    // Get logged-in user's role
    const role = localStorage.getItem("role");

    // Close sidebar on mobile
    const closeSidebar = () => {
        if (window.innerWidth <= 768 && typeof setOpen === "function") {
            setOpen(false);
        }
    };

    // Logout
    const logout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    return (
        <>
            {/* =====================================
                HAMBURGER
            ===================================== */}

            <button
                className="hamburger"
                onClick={() => setOpen(!open)}
            >
                ☰
            </button>


            {/* =====================================
                OVERLAY
            ===================================== */}

            {open && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setOpen(false)}
                />
            )}


            {/* =====================================
                SIDEBAR
            ===================================== */}

            <aside
                className={`sidebar ${open ? "active" : ""}`}
            >

                {/* Logo */}

                <h2 className="sidebar-logo">
                    NIELIT ERP
                </h2>


                <ul>

                    {/* =====================================
                        STUDENT MENU
                    ===================================== */}

                    {role === "student" && (
                        <>

                            {/* Dashboard */}
                            <li className="sidebar-heading">
                                Dashboard
                            </li>

                            <li>
                                <Link
                                    to="/dashboard"
                                    onClick={closeSidebar}
                                >
                                    <FaHome />
                                    <span>Dashboard</span>
                                </Link>
                            </li>


                            {/* Personal */}

                            <li className="sidebar-heading">
                                Personal
                            </li>

                            <li>
                                <Link
                                    to="/profile"
                                    onClick={closeSidebar}
                                >
                                    <FaUser />
                                    <span>My Profile</span>
                                </Link>
                            </li>


                            {/* Academic */}
                            <li className="sidebar-heading">
                                Academic
                            </li>

                            <li>
                                <Link
                                    to="/courses"
                                    onClick={closeSidebar}
                                >
                                    <FaBook />
                                    <span>Courses</span>
                                </Link>
                            </li>


                            <li>
                                <Link
                                    to="/attendance"
                                    onClick={closeSidebar}
                                >
                                    <FaCalendarCheck />
                                    <span>Attendance</span>
                                </Link>
                            </li>


                            <li>
                                <Link
                                    to="/results"
                                    onClick={closeSidebar}
                                >
                                    <FaClipboardList />
                                    <span>Results</span>
                                </Link>
                            </li>


                            {/* Finance */}

                            <li className="sidebar-heading">
                                Finance
                            </li>

                            <li>
                                <Link
                                    to="/fees"
                                    onClick={closeSidebar}
                                >
                                    <FaMoneyBillWave />
                                    <span>Fees</span>
                                </Link>
                            </li>

                            <li className="sidebar-heading">
                                Campus Services
                            </li>

                            <li>
                                <Link
                                    to="/library"
                                    onClick={closeSidebar}
                                >
                                    <FaBookOpen />
                                    <span>Library</span>
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/timetable"
                                    onClick={closeSidebar}
                                >
                                    <FaClock />
                                    <span>Timetable</span>
                                </Link>
                            </li>

                            <li className="sidebar-heading">
                                Communication
                            </li>

                            <li>
                                <Link
                                    to="/notices"
                                    onClick={closeSidebar}
                                >
                                    <FaBell />
                                    <span>Notices</span>
                                </Link>
                            </li>

                        </>
                    )}


                    {/* =====================================
                        TEACHER MENU
                    ===================================== */}

                    {/* =====================================
    TEACHER MENU
===================================== */}

                    {role === "teacher" && (
                        <>

                            {/* Dashboard */}

                            <li className="sidebar-heading">
                                Dashboard
                            </li>

                            <li>
                                <Link
                                    to="/teacher/dashboard"
                                    onClick={closeSidebar}
                                >
                                    <FaHome />
                                    <span>Dashboard</span>
                                </Link>
                            </li>


                            {/* ================================
            PERSONAL
        ================================= */}

                            <li className="sidebar-heading">
                                Personal
                            </li>

                            <li>
                                <Link
                                    to="/teacher/profile"
                                    onClick={closeSidebar}
                                >
                                    <FaUser />
                                    <span>My Profile</span>
                                </Link>
                            </li>


                            {/* ================================
            ACADEMIC
        ================================= */}

                            <li className="sidebar-heading">
                                Academic
                            </li>


                            {/* Upload Assignment */}

                            <li>
                                <a
                                    href="/teacher/dashboard#upload-assignment"
                                    onClick={closeSidebar}
                                >
                                    <FaClipboardList />
                                    <span>Upload Assignment</span>
                                </a>
                            </li>


                            {/* Uploaded Assignments */}

                            <li>
                                <a
                                    href="/teacher/dashboard#uploaded-assignments"
                                    onClick={closeSidebar}
                                >
                                    <FaBookOpen />
                                    <span>Uploaded Assignments</span>
                                </a>
                            </li>


                            {/* ================================
            TIMETABLE
        ================================= */}

                            <li>
                                <Link
                                    to="/teacher/timetable"
                                    onClick={closeSidebar}
                                >
                                    <FaClock />
                                    <span>Manage Timetable</span>
                                </Link>
                            </li>


                            {/* ================================
            NOTICES
        ================================= */}

                            <li>
                                <a
                                    href="/teacher/dashboard#publish-notice"
                                    onClick={closeSidebar}
                                >
                                    <FaBell />
                                    <span>Publish Notice</span>
                                </a>
                            </li>


                            <li>
                                <a
                                    href="/teacher/dashboard#notice-list"
                                    onClick={closeSidebar}
                                >
                                    <FaBook />
                                    <span>Notice List</span>
                                </a>
                            </li>


                            {/* ================================
            REMINDERS
        ================================= */}

                            <li>
                                <a
                                    href="/teacher/dashboard#reminders"
                                    onClick={closeSidebar}
                                >
                                    <FaClock />
                                    <span>Reminders</span>
                                </a>
                            </li>

                        </>
                    )}

                </ul>

                {/* =====================================
    ADMIN MENU
===================================== */}

                {role === "admin" && (
                    <>

                        {/* ================= DASHBOARD ================= */}

                        <li>
                            <Link
                                to="/admin/dashboard"
                                onClick={closeSidebar}
                            >
                                <FaHome />
                                <span>Dashboard</span>
                            </Link>
                        </li>


                        {/* ================= PERSONAL ================= */}

                        <li className="sidebar-heading">
                            Personal
                        </li>

                        <li>
                            <Link
                                to="/admin/profile"
                                onClick={closeSidebar}
                            >
                                <FaUser />
                                <span>My Profile</span>
                            </Link>
                        </li>


                        {/* ================= MANAGEMENT ================= */}

                        <li className="sidebar-heading">
                            Management
                        </li>


                        {/* Students */}

                        <li>
                            <Link
                                to="/admin/students"
                                onClick={closeSidebar}
                            >
                                <FaUsers />
                                <span>Students</span>
                            </Link>
                        </li>


                        {/* Teachers */}

                        <li>
                            <Link
                                to="/admin/teachers"
                                onClick={closeSidebar}
                            >
                                <FaChalkboardTeacher />
                                <span>Teachers</span>
                            </Link>
                        </li>


                        {/* ================= ACADEMIC ================= */}

                        <li className="sidebar-heading">
                            Academic
                        </li>


                        <li>
                            <Link
                                to="/admin/courses"
                                onClick={closeSidebar}
                            >
                                <FaBook />
                                <span>Courses</span>
                            </Link>
                        </li>


                        <li>
                            <Link
                                to="/admin/subjects"
                                onClick={closeSidebar}
                            >
                                <FaBookOpen />
                                <span>Subjects</span>
                            </Link>
                        </li>


                        <li>
                            <Link
                                to="/admin/semesters"
                                onClick={closeSidebar}
                            >
                                <FaCalendarAlt />
                                <span>Semesters</span>
                            </Link>
                        </li>


                        {/* ================= OPERATIONS ================= */}

                        <li className="sidebar-heading">
                            Operations
                        </li>


                        <li>
                            <Link
                                to="/admin/notices"
                                onClick={closeSidebar}
                            >
                                <FaBell />
                                <span>Notices</span>
                            </Link>
                        </li>


                        <li>
                            <Link
                                to="/admin/attendance"
                                onClick={closeSidebar}
                            >
                                <FaCalendarCheck />
                                <span>Attendance</span>
                            </Link>
                        </li>


                        <li>
                            <Link
                                to="/admin/results"
                                onClick={closeSidebar}
                            >
                                <FaClipboardList />
                                <span>Results</span>
                            </Link>
                        </li>


                        {/* ================= FINANCE ================= */}

                        <li className="sidebar-heading">
                            Finance
                        </li>


                        <li>
                            <Link
                                to="/admin/fees"
                                onClick={closeSidebar}
                            >
                                <FaMoneyBillWave />
                                <span>Fees</span>
                            </Link>
                        </li>


                        {/* ================= REPORTS ================= */}

                        <li className="sidebar-heading">
                            Reports
                        </li>


                        <li>
                            <Link
                                to="/admin/reports"
                                onClick={closeSidebar}
                            >
                                <FaChartBar />
                                <span>Reports</span>
                            </Link>
                        </li>


                    </>
                )}


                {/* =====================================
                    LOGOUT
                ===================================== */}

                <div className="logout">

                    <button
                        className="logout-btn"
                        onClick={logout}
                    >

                        <FaSignOutAlt />

                        <span>
                            Logout
                        </span>

                    </button>

                </div>

            </aside>
        </>
    );
}