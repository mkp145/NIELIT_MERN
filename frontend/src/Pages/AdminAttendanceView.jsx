import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    FaArrowLeft,
    FaEdit,
    FaCalendarCheck,
    FaBook,
    FaGraduationCap,
    FaUserTie,
    FaUsers,
    FaCheckCircle,
    FaTimesCircle,
    FaChartPie
} from "react-icons/fa";

import "./AdminAttendanceView.css";


export default function AdminAttendanceView() {

    const navigate = useNavigate();

    const { attendanceId } = useParams();


    // =====================================================
    // STATE
    // =====================================================

    const [attendance, setAttendance] = useState(null);

    const [loading, setLoading] = useState(true);


    // =====================================================
    // LOAD ATTENDANCE
    // =====================================================

    useEffect(() => {

        const loadAttendance = async () => {

            try {

                const res = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/attendance/${attendanceId}`
                );

                const data = await res.json();

                console.log("Attendance:", data);


                if (data.success) {

                    setAttendance(
                        data.attendance
                    );

                } else {

                    alert(
                        data.message ||
                        "Attendance record not found."
                    );

                    navigate(
                        "/admin/attendance"
                    );

                }

            } catch (error) {

                console.error(
                    "Attendance View Error:",
                    error
                );

                alert(
                    "Server Error. Please try again."
                );

                navigate(
                    "/admin/attendance"
                );

            } finally {

                setLoading(false);

            }

        };


        if (attendanceId) {
            loadAttendance();
        }

    }, [attendanceId, navigate]);


    const handleDelete = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this attendance record?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/attendance/${attendanceId}`,
                {
                    method: "DELETE"
                }
            );

            const data = await res.json();

            if (data.success) {

                alert(
                    "Attendance deleted successfully!"
                );

                navigate(
                    "/admin/attendance",
                    { replace: true }
                );

            } else {

                alert(
                    data.message ||
                    "Failed to delete attendance."
                );

            }

        } catch (error) {

            console.error(
                "Delete Attendance Error:",
                error
            );

            alert(
                "Server Error. Please try again."
            );

        }

    };

    // =====================================================
    // DATE
    // =====================================================

    const formatDate = (date) => {

        if (!date) {
            return "-";
        }


        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "long",
                year: "numeric"
            }
        );

    };


    // =====================================================
    // VALUES
    // =====================================================

    const present =
        Number(
            attendance?.present
        ) || 0;


    const absent =
        Number(
            attendance?.absent
        ) || 0;


    const total =
        Number(
            attendance?.totalStudents
        ) || present + absent;


    const percentage =
        total > 0
            ? Math.round(
                (present / total) * 100
            )
            : 0;


    // =====================================================
    // STATUS
    // =====================================================

    const getStatus = () => {

        if (percentage >= 75) {
            return {
                text: "Good",
                className: "good"
            };
        }

        if (percentage >= 50) {
            return {
                text: "Warning",
                className: "warning"
            };
        }

        return {
            text: "Low",
            className: "danger"
        };

    };


    const status = getStatus();


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="admin-attendance-view-loading">

                <FaCalendarCheck />

                <p>
                    Loading attendance...
                </p>

            </div>

        );

    }


    // =====================================================
    // NO DATA
    // =====================================================

    if (!attendance) {

        return (

            <div className="admin-attendance-view-empty">

                <FaCalendarCheck />

                <h2>
                    Attendance Not Found
                </h2>

                <button
                    onClick={() =>
                        navigate(
                            "/admin/attendance"
                        )
                    }
                >
                    Back to Attendance
                </button>

            </div>

        );

    }


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="admin-attendance-view-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="admin-attendance-view-header">

                <div>

                    <h1>
                        Attendance Details
                    </h1>

                    <p>
                        View attendance record information.
                    </p>

                </div>


                <div className="attendance-view-header-actions">

                    <button
                        className="attendance-view-back-btn"
                        onClick={() =>
                            navigate(
                                "/admin/attendance"
                            )
                        }
                    >

                        <FaArrowLeft />

                        Back to Attendance

                    </button>


                    <button
                        className="attendance-view-edit-btn"
                        onClick={() =>
                            navigate(
                                `/admin/attendance/edit/${attendanceId}`
                            )
                        }
                    >

                        <FaEdit />

                        Edit

                    </button>

                    <button
                        className="attendance-view-delete-btn"
                        onClick={handleDelete}
                    >
                        Delete Attendance
                    </button>

                </div>

            </div>



            {/* =================================================
                MAIN CARD
            ================================================= */}

            <div className="attendance-view-card">


                {/* =================================================
                    TITLE
                ================================================= */}

                <div className="attendance-view-title">

                    <div className="attendance-view-icon">

                        <FaCalendarCheck />

                    </div>


                    <div>

                        <h2>

                            {
                                attendance.subject ||
                                attendance.subjectCode ||
                                "Attendance"
                            }

                        </h2>

                        <p>

                            {
                                attendance.subjectCode ||
                                "Attendance Record"
                            }

                        </p>

                    </div>


                    <span
                        className={`attendance-view-status ${status.className}`}
                    >

                        {status.text}

                    </span>

                </div>



                {/* =================================================
                    BASIC INFORMATION
                ================================================= */}

                <div className="attendance-view-section">

                    <h3>
                        Attendance Information
                    </h3>


                    <div className="attendance-info-grid">


                        {/* DATE */}

                        <div className="attendance-info-item">

                            <div className="attendance-info-item-icon">

                                <FaCalendarCheck />

                            </div>


                            <div>

                                <span>
                                    Attendance Date
                                </span>

                                <strong>
                                    {
                                        formatDate(
                                            attendance.date
                                        )
                                    }
                                </strong>

                            </div>

                        </div>



                        {/* SUBJECT */}

                        <div className="attendance-info-item">

                            <div className="attendance-info-item-icon">

                                <FaBook />

                            </div>


                            <div>

                                <span>
                                    Subject
                                </span>

                                <strong>
                                    {
                                        attendance.subject ||
                                        "-"
                                    }
                                </strong>

                            </div>

                        </div>



                        {/* COURSE */}

                        <div className="attendance-info-item">

                            <div className="attendance-info-item-icon">

                                <FaGraduationCap />

                            </div>


                            <div>

                                <span>
                                    Course
                                </span>

                                <strong>
                                    {
                                        attendance.course ||
                                        "-"
                                    }
                                </strong>

                            </div>

                        </div>



                        {/* SEMESTER */}

                        <div className="attendance-info-item">

                            <div className="attendance-info-item-icon">

                                <FaBook />

                            </div>


                            <div>

                                <span>
                                    Semester
                                </span>

                                <strong>
                                    {
                                        attendance.semester ||
                                        "-"
                                    }
                                </strong>

                            </div>

                        </div>



                        {/* TEACHER */}

                        <div className="attendance-info-item">

                            <div className="attendance-info-item-icon">

                                <FaUserTie />

                            </div>


                            <div>

                                <span>
                                    Teacher
                                </span>

                                <strong>
                                    {
                                        attendance.teacher ||
                                        "-"
                                    }
                                </strong>

                            </div>

                        </div>



                        {/* SUBJECT CODE */}

                        <div className="attendance-info-item">

                            <div className="attendance-info-item-icon">

                                <FaBook />

                            </div>


                            <div>

                                <span>
                                    Subject Code
                                </span>

                                <strong>
                                    {
                                        attendance.subjectCode ||
                                        "-"
                                    }
                                </strong>

                            </div>

                        </div>


                    </div>

                </div>



                {/* =================================================
                    ATTENDANCE SUMMARY
                ================================================= */}

                <div className="attendance-view-section">

                    <h3>
                        Attendance Summary
                    </h3>


                    <div className="attendance-summary-grid">


                        {/* TOTAL */}

                        <div className="attendance-summary-card total">

                            <div>

                                <FaUsers />

                            </div>

                            <span>
                                Total Students
                            </span>

                            <strong>
                                {total}
                            </strong>

                        </div>



                        {/* PRESENT */}

                        <div className="attendance-summary-card present">

                            <div>

                                <FaCheckCircle />

                            </div>

                            <span>
                                Present
                            </span>

                            <strong>
                                {present}
                            </strong>

                        </div>



                        {/* ABSENT */}

                        <div className="attendance-summary-card absent">

                            <div>

                                <FaTimesCircle />

                            </div>

                            <span>
                                Absent
                            </span>

                            <strong>
                                {absent}
                            </strong>

                        </div>



                        {/* PERCENTAGE */}

                        <div className="attendance-summary-card percentage">

                            <div>

                                <FaChartPie />

                            </div>

                            <span>
                                Attendance
                            </span>

                            <strong>
                                {percentage}%
                            </strong>

                        </div>


                    </div>

                </div>



                {/* =================================================
                    ATTENDANCE PROGRESS
                ================================================= */}

                <div className="attendance-progress-section">

                    <div className="attendance-progress-header">

                        <div>

                            <h3>
                                Attendance Percentage
                            </h3>

                            <p>
                                Present students out of total students
                            </p>

                        </div>


                        <strong>
                            {percentage}%
                        </strong>

                    </div>


                    <div className="attendance-progress-track">

                        <div
                            className={`attendance-progress-fill ${status.className}`}
                            style={{
                                width:
                                    `${percentage}%`
                            }}
                        />

                    </div>


                    <div className="attendance-progress-labels">

                        <span>
                            0%
                        </span>

                        <span>
                            50%
                        </span>

                        <span>
                            75%
                        </span>

                        <span>
                            100%
                        </span>

                    </div>

                </div>



                {/* =================================================
                    FOOTER ACTIONS
                ================================================= */}

                <div className="attendance-view-footer">

                    <button
                        className="attendance-view-footer-back"
                        onClick={() =>
                            navigate(
                                "/admin/attendance"
                            )
                        }
                    >

                        <FaArrowLeft />

                        Back to Attendance

                    </button>


                    <button
                        className="attendance-view-footer-edit"
                        onClick={() =>
                            navigate(
                                `/admin/attendance/edit/${attendanceId}`
                            )
                        }
                    >

                        <FaEdit />

                        Edit Attendance

                    </button>

                </div>


            </div>

        </div>

    );

}