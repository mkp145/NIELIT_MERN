import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";

import {
    FaArrowLeft,
    FaEdit,
    FaUserGraduate,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaCalendarAlt,
    FaVenusMars,
    FaGlobe,
    FaIdCard,
    FaGraduationCap,
    FaBuilding,
    FaBook,
    FaLayerGroup
} from "react-icons/fa";

import "./AdminStudentDetails.css";

export default function AdminStudentDetails() {

    const navigate = useNavigate();

    const { userId } = useParams();

    const [open, setOpen] = useState(false);

    const [student, setStudent] = useState(null);

    const [loading, setLoading] = useState(true);


    // ==========================================
    // CHECK ADMIN
    // ==========================================

    useEffect(() => {

        const token = localStorage.getItem("Token");
        const role = localStorage.getItem("role");

        if (!token || role !== "admin") {
            navigate("/login");
        }

    }, [navigate]);


    // ==========================================
    // LOAD STUDENT
    // ==========================================

    useEffect(() => {

        if (!userId) return;

        const loadStudent = async () => {

            try {

                setLoading(true);

                const res = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/admin/students/${userId}`
                );

                const data = await res.json();

                if (data.success) {

                    setStudent(data.student);

                } else {

                    alert(
                        data.message ||
                        "Student not found."
                    );

                    navigate("/admin/students");

                }

            } catch (err) {

                console.log(
                    "Student Details Error:",
                    err
                );

                alert(
                    "Unable to load student."
                );

                navigate("/admin/students");

            } finally {

                setLoading(false);

            }

        };

        loadStudent();

    }, [userId, navigate]);


    // ==========================================
    // EDIT STUDENT
    // ==========================================

    const handleEdit = () => {

        navigate(
            `/admin/students/${userId}/edit`
        );

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <div className="admin-details-loading">

                <FaUserGraduate />

                <h2>
                    Loading Student Profile...
                </h2>

            </div>

        );

    }


    // ==========================================
    // NO STUDENT
    // ==========================================

    if (!student) {

        return (

            <div className="admin-details-loading">

                <FaUserGraduate />

                <h2>
                    Student not found
                </h2>

                <button
                    onClick={() =>
                        navigate("/admin/students")
                    }
                >
                    Back to Students
                </button>

            </div>

        );

    }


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
                    title="Student Profile"
                />


                {/* =================================
                    PAGE HEADER
                ================================= */}

                <div className="student-details-header">

                    <div>

                        <button
                            className="details-back-btn"
                            onClick={() =>
                                navigate(
                                    "/admin/students"
                                )
                            }
                        >

                            <FaArrowLeft />

                            Back to Students

                        </button>


                        <h1>
                            Student Profile
                        </h1>

                        <p>
                            View student information and
                            academic details.
                        </p>

                    </div>


                    <button
                        className="details-edit-btn"
                        onClick={handleEdit}
                    >

                        <FaEdit />

                        Edit Student

                    </button>

                </div>


                {/* =================================
                    PROFILE HEADER CARD
                ================================= */}

                <div className="student-profile-card">

                    {/* PHOTO */}

                    <div className="student-profile-photo">

                        {student.profileImage ? (

                            <img
                                src={student.profileImage}
                                alt={student.fullName}
                            />

                        ) : (

                            <div className="student-avatar-large">

                                {student.fullName
                                    ?.charAt(0)
                                    .toUpperCase()}

                            </div>

                        )}

                    </div>


                    {/* BASIC INFO */}

                    <div className="student-profile-main">

                        <span className="student-role">

                            <FaUserGraduate />

                            Student

                        </span>


                        <h2>
                            {student.fullName}
                        </h2>


                        <p>
                            {student.programme ||
                                "Programme not specified"}
                        </p>


                        <div className="student-profile-tags">

                            <span>

                                <FaIdCard />

                                {student.rollNo ||
                                    "No Roll Number"}

                            </span>


                            <span>

                                <FaBuilding />

                                {student.department ||
                                    "Department not specified"}

                            </span>


                            <span>

                                <FaLayerGroup />

                                {student.semester
                                    ? `Semester ${student.semester}`
                                    : "Semester not specified"}

                            </span>

                        </div>

                    </div>

                </div>


                {/* =================================
                    PERSONAL INFORMATION
                ================================= */}

                <div className="details-section">

                    <div className="details-section-header">

                        <div className="details-section-icon">

                            <FaUser />

                        </div>

                        <div>

                            <h2>
                                Personal Information
                            </h2>

                            <p>
                                Basic information about the student
                            </p>

                        </div>

                    </div>


                    <div className="details-grid">

                        {/* FULL NAME */}

                        <div className="detail-item">

                            <span>
                                Full Name
                            </span>

                            <strong>
                                {student.fullName || "-"}
                            </strong>

                        </div>


                        {/* FATHER */}

                        <div className="detail-item">

                            <span>
                                Father's Name
                            </span>

                            <strong>
                                {student.fatherName || "-"}
                            </strong>

                        </div>


                        {/* GENDER */}

                        <div className="detail-item">

                            <span>
                                <FaVenusMars />

                                Gender
                            </span>

                            <strong>
                                {student.gender || "-"}
                            </strong>

                        </div>


                        {/* DOB */}

                        <div className="detail-item">

                            <span>
                                <FaCalendarAlt />

                                Date of Birth
                            </span>

                            <strong>
                                {student.dob || "-"}
                            </strong>

                        </div>


                        {/* EMAIL */}

                        <div className="detail-item">

                            <span>
                                <FaEnvelope />

                                Email
                            </span>

                            <strong>
                                {student.email || "-"}
                            </strong>

                        </div>


                        {/* PHONE */}

                        <div className="detail-item">

                            <span>
                                <FaPhone />

                                Phone
                            </span>

                            <strong>
                                {student.phone || "-"}
                            </strong>

                        </div>


                        {/* NATIONALITY */}

                        <div className="detail-item">

                            <span>
                                <FaGlobe />

                                Nationality
                            </span>

                            <strong>
                                {student.nationality || "-"}
                            </strong>

                        </div>


                        {/* USER ID */}

                        <div className="detail-item">

                            <span>
                                <FaIdCard />

                                User ID
                            </span>

                            <strong>
                                {student.userId || "-"}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =================================
                    ACADEMIC INFORMATION
                ================================= */}

                <div className="details-section">

                    <div className="details-section-header">

                        <div className="details-section-icon">

                            <FaGraduationCap />

                        </div>

                        <div>

                            <h2>
                                Academic Information
                            </h2>

                            <p>
                                Student's academic details
                            </p>

                        </div>

                    </div>


                    <div className="details-grid">

                        {/* ROLL */}

                        <div className="detail-item">

                            <span>
                                <FaIdCard />

                                Roll Number
                            </span>

                            <strong>
                                {student.rollNo || "-"}
                            </strong>

                        </div>


                        {/* DEPARTMENT */}

                        <div className="detail-item">

                            <span>
                                <FaBuilding />

                                Department
                            </span>

                            <strong>
                                {student.department || "-"}
                            </strong>

                        </div>


                        {/* PROGRAMME */}

                        <div className="detail-item">

                            <span>
                                <FaBook />

                                Programme
                            </span>

                            <strong>
                                {student.programme || "-"}
                            </strong>

                        </div>


                        {/* SEMESTER */}

                        <div className="detail-item">

                            <span>
                                <FaLayerGroup />

                                Semester
                            </span>

                            <strong>
                                {student.semester
                                    ? `Semester ${student.semester}`
                                    : "-"}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =================================
                    CONTACT CARD
                ================================= */}

                <div className="student-contact-card">

                    <div>

                        <FaEnvelope />

                        <div>

                            <span>
                                Email
                            </span>

                            <strong>
                                {student.email || "-"}
                            </strong>

                        </div>

                    </div>


                    <div>

                        <FaPhone />

                        <div>

                            <span>
                                Phone
                            </span>

                            <strong>
                                {student.phone || "-"}
                            </strong>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}