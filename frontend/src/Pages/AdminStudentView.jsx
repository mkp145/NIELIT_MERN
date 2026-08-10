import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";
import {
    FaArrowLeft,
    FaEdit,
    FaUserGraduate,
    FaEnvelope,
    FaIdCard,
    FaBook
} from "react-icons/fa";
import "./AdminStudentView.css";

export default function AdminStudentView() {

    const navigate = useNavigate();
    const { userId } = useParams();

    const [open, setOpen] = useState(false);
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);


    // =====================================
    // CHECK ADMIN
    // =====================================

    useEffect(() => {

        const token = localStorage.getItem("Token");
        const role = localStorage.getItem("role");

        if (!token || role !== "admin") {
            navigate("/login");
        }

    }, [navigate]);


    // =====================================
    // LOAD STUDENT
    // =====================================

    useEffect(() => {

        const loadStudent = async () => {

            try {

                const res = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/admin/students/${userId}`
                );

                const data = await res.json();

                if (data.success) {

                    setStudent(data.student);

                } else {

                    alert(data.message || "Student not found");

                    navigate("/admin/students");

                }

            } catch (err) {

                console.log("Student Error:", err);

                alert("Failed to load student.");

            } finally {

                setLoading(false);

            }

        };

        if (userId) {
            loadStudent();
        }

    }, [userId, navigate]);


    // =====================================
    // LOADING
    // =====================================

    if (loading) {

        return (

            <div className="dashboard-container">

                <Sidebar
                    open={open}
                    setOpen={setOpen}
                />

                <div className="dashboard-content">

                    <Topbar title="Student Profile" />

                    <div className="student-profile-loading">

                        <h2>
                            Loading student...
                        </h2>

                    </div>

                </div>

            </div>

        );

    }


    if (!student) {
        return null;
    }


    // =====================================
    // PAGE
    // =====================================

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

                <Topbar title="Student Profile" />


                {/* =====================================
                    HEADER
                ===================================== */}

                <div className="student-view-header">

                    <button
                        className="back-btn"
                        onClick={() =>
                            navigate("/admin/students")
                        }
                    >

                        <FaArrowLeft />

                        Back to Students

                    </button>


                    <button
                        className="edit-student-btn"
                        onClick={() =>
                            navigate(
                                `/admin/students/${student.userId}/edit`
                            )
                        }
                    >

                        <FaEdit />

                        Edit Student

                    </button>

                </div>


                {/* =====================================
                    PROFILE CARD
                ===================================== */}

                <div className="student-profile-card">


                    {/* =================================
                        PROFILE HEADER
                    ================================= */}

                    <div className="student-profile-header">

                        <div className="student-big-avatar">
{student.profileImage ? (
    <img
        src={student.profileImage}
        alt={student.fullName || "Student"}
    />
) : (
    student.fullName
        ?.charAt(0)
        ?.toUpperCase()
)}

                        </div>


                        <div className="student-profile-title">

                            <h1>
                                {student.fullName}
                            </h1>

                            <p>
                                {student.programme || "Student"}
                            </p>

                            <span>
                                {student.rollNo
                                    ? `Roll No: ${student.rollNo}`
                                    : "No Roll Number"
                                }
                            </span>

                        </div>

                    </div>


                    {/* =================================
                        PERSONAL INFORMATION
                    ================================= */}

                    <div className="student-section">

                        <div className="student-section-title">

                            <FaUserGraduate />

                            <h2>
                                Personal Information
                            </h2>

                        </div>


                        <div className="student-info-grid">

                            <div className="student-info-box">

                                <span>
                                    Full Name
                                </span>

                                <strong>
                                    {student.fullName || "-"}
                                </strong>

                            </div>


                            <div className="student-info-box">

                                <span>
                                    Father's Name
                                </span>

                                <strong>
                                    {student.fatherName || "-"}
                                </strong>

                            </div>


                            <div className="student-info-box">

                                <span>
                                    Gender
                                </span>

                                <strong>
                                    {student.gender || "-"}
                                </strong>

                            </div>


                            <div className="student-info-box">

                                <span>
                                    Date of Birth
                                </span>

                                <strong>
                                    {student.dob || "-"}
                                </strong>

                            </div>


                            <div className="student-info-box">

                                <span>
                                    Nationality
                                </span>

                                <strong>
                                    {student.nationality || "-"}
                                </strong>

                            </div>

                        </div>

                    </div>


                    {/* =================================
                        CONTACT INFORMATION
                    ================================= */}

                    <div className="student-section">

                        <div className="student-section-title">

                            <FaEnvelope />

                            <h2>
                                Contact Information
                            </h2>

                        </div>


                        <div className="student-info-grid">

                            <div className="student-info-box">

                                <span>
                                    Email
                                </span>

                                <strong>
                                    {student.email || "-"}
                                </strong>

                            </div>


                            <div className="student-info-box">

                                <span>
                                    Phone
                                </span>

                                <strong>
                                    {student.phone || "-"}
                                </strong>

                            </div>

                        </div>

                    </div>


                    {/* =================================
                        ACADEMIC INFORMATION
                    ================================= */}

                    <div className="student-section">

                        <div className="student-section-title">

                            <FaBook />

                            <h2>
                                Academic Information
                            </h2>

                        </div>


                        <div className="student-info-grid">

                            <div className="student-info-box">

                                <span>
                                    Roll Number
                                </span>

                                <strong>
                                    {student.rollNo || "-"}
                                </strong>

                            </div>


                            <div className="student-info-box">

                                <span>
                                    Department
                                </span>

                                <strong>
                                    {student.department || "-"}
                                </strong>

                            </div>


                            <div className="student-info-box">

                                <span>
                                    Programme
                                </span>

                                <strong>
                                    {student.programme || "-"}
                                </strong>

                            </div>


                            <div className="student-info-box">

                                <span>
                                    Semester
                                </span>

                                <strong>
                                    {student.semester
                                        ? `Semester ${student.semester}`
                                        : "-"
                                    }
                                </strong>

                            </div>

                        </div>

                    </div>


                    {/* =================================
                        ACCOUNT INFORMATION
                    ================================= */}

                    <div className="student-section">

                        <div className="student-section-title">

                            <FaIdCard />

                            <h2>
                                Account Information
                            </h2>

                        </div>


                        <div className="student-info-grid">

                            <div className="student-info-box">

                                <span>
                                    User ID
                                </span>

                                <strong>
                                    {student.userId || "-"}
                                </strong>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}
