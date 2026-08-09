import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";

import {
    FaArrowLeft,
    FaEdit,
    FaUserTie,
    FaEnvelope,
    FaPhone,
    FaVenusMars,
    FaBirthdayCake,
    FaBuilding,
    FaBriefcase,
    FaGraduationCap,
    FaBookOpen,
    FaCalendarAlt,
    FaIdBadge
} from "react-icons/fa";

import "./AdminTeacherView.css";


export default function AdminTeacherView() {

    const navigate = useNavigate();

    const { userId } = useParams();

    const [open, setOpen] = useState(false);

    const [teacher, setTeacher] = useState(null);

    const [loading, setLoading] = useState(true);


    // =====================================
    // CHECK ADMIN
    // =====================================

    useEffect(() => {

        const token =
            localStorage.getItem("Token");

        const role =
            localStorage.getItem("role");

        if (!token || role !== "admin") {

            navigate("/login");

        }

    }, [navigate]);


    // =====================================
    // LOAD TEACHER
    // =====================================

    useEffect(() => {

        const loadTeacher = async () => {

            try {

                setLoading(true);

                const res = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/admin/teachers/${userId}`
                );

                const data = await res.json();

                if (data.success) {

                    setTeacher(data.teacher);

                } else {

                    alert(
                        data.message ||
                        "Teacher not found."
                    );

                    navigate("/admin/teachers");

                }

            } catch (err) {

                console.error(
                    "Teacher View Error:",
                    err
                );

                alert("Server Error");

                navigate("/admin/teachers");

            } finally {

                setLoading(false);

            }

        };


        if (userId) {

            loadTeacher();

        }

    }, [userId, navigate]);


    // =====================================
    // LOADING
    // =====================================

    if (loading) {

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
                        title="Teacher Details"
                    />

                    <div className="teacher-view-loading">

                        Loading teacher details...

                    </div>

                </div>

            </div>

        );

    }


    if (!teacher) {

        return null;

    }


    return (

        <div
            className={`dashboard-container ${
                open ? "sidebar-open" : ""
            }`}
        >

            {/* =====================================
                SIDEBAR
            ===================================== */}

            <Sidebar
                open={open}
                setOpen={setOpen}
            />


            {/* =====================================
                CONTENT
            ===================================== */}

            <div className="dashboard-content">

                <Topbar
                    title="Teacher Details"
                />


                {/* =====================================
                    BACK
                ===================================== */}

                <button
                    className="teacher-back-btn"
                    onClick={() =>
                        navigate("/admin/teachers")
                    }
                >

                    <FaArrowLeft />

                    Back to Teachers

                </button>


                {/* =====================================
                    PROFILE HEADER
                ===================================== */}

                <div className="teacher-profile-card">


                    <div className="teacher-profile-left">


                        {teacher.profileImage ? (

                            <img
                                className="teacher-profile-image"
                                src={teacher.profileImage}
                                alt={teacher.fullName}
                            />

                        ) : (

                            <div className="teacher-profile-avatar">

                                <FaUserTie />

                            </div>

                        )}


                        <div className="teacher-profile-info">

                            <h1>
                                {teacher.fullName}
                            </h1>

                            <p>
                                {teacher.designation ||
                                    "Teacher"}
                            </p>

                            <span>

                                <FaIdBadge />

                                {teacher.employeeId ||
                                    "No Employee ID"}

                            </span>

                        </div>

                    </div>


                    <button
                        className="teacher-edit-main-btn"
                        onClick={() =>
                            navigate(
                                `/admin/teachers/${teacher.userId}/edit`
                            )
                        }
                    >

                        <FaEdit />

                        Edit Teacher

                    </button>

                </div>


                {/* =====================================
                    PERSONAL INFORMATION
                ===================================== */}

                <div className="teacher-info-card">

                    <div className="teacher-section-title">

                        <h2>
                            Personal Information
                        </h2>

                    </div>


                    <div className="teacher-info-grid">


                        <div className="teacher-info-item">

                            <span>
                                <FaUserTie />
                                Full Name
                            </span>

                            <strong>
                                {teacher.fullName || "-"}
                            </strong>

                        </div>


                        <div className="teacher-info-item">

                            <span>
                                <FaVenusMars />
                                Gender
                            </span>

                            <strong>
                                {teacher.gender || "-"}
                            </strong>

                        </div>


                        <div className="teacher-info-item">

                            <span>
                                <FaBirthdayCake />
                                Date of Birth
                            </span>

                            <strong>
                                {teacher.dob || "-"}
                            </strong>

                        </div>


                        <div className="teacher-info-item">

                            <span>
                                <FaEnvelope />
                                Email
                            </span>

                            <strong>
                                {teacher.email || "-"}
                            </strong>

                        </div>


                        <div className="teacher-info-item">

                            <span>
                                <FaPhone />
                                Phone
                            </span>

                            <strong>
                                {teacher.phone || "-"}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =====================================
                    PROFESSIONAL INFORMATION
                ===================================== */}

                <div className="teacher-info-card">

                    <div className="teacher-section-title">

                        <h2>
                            Professional Information
                        </h2>

                    </div>


                    <div className="teacher-info-grid">


                        <div className="teacher-info-item">

                            <span>
                                <FaIdBadge />
                                Employee ID
                            </span>

                            <strong>
                                {teacher.employeeId || "-"}
                            </strong>

                        </div>


                        <div className="teacher-info-item">

                            <span>
                                <FaBuilding />
                                Department
                            </span>

                            <strong>
                                {teacher.department || "-"}
                            </strong>

                        </div>


                        <div className="teacher-info-item">

                            <span>
                                <FaBriefcase />
                                Designation
                            </span>

                            <strong>
                                {teacher.designation || "-"}
                            </strong>

                        </div>


                        <div className="teacher-info-item">

                            <span>
                                <FaGraduationCap />
                                Qualification
                            </span>

                            <strong>
                                {teacher.qualification || "-"}
                            </strong>

                        </div>


                        <div className="teacher-info-item">

                            <span>
                                <FaBookOpen />
                                Specialization
                            </span>

                            <strong>
                                {teacher.specialization || "-"}
                            </strong>

                        </div>


                        <div className="teacher-info-item">

                            <span>
                                <FaCalendarAlt />
                                Joining Date
                            </span>

                            <strong>
                                {teacher.joiningDate || "-"}
                            </strong>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}