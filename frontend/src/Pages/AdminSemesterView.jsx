import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FaGraduationCap,
    FaCalendarAlt,
    FaCheckCircle,
    FaArrowLeft
} from "react-icons/fa";

import "./AdminSemesterView.css";

export default function AdminSemesterView() {

    const navigate = useNavigate();
    const { semesterId } = useParams();

    const [semester, setSemester] = useState(null);
    const [loading, setLoading] = useState(true);


    // =====================================================
    // LOAD SEMESTER
    // =====================================================

    useEffect(() => {

        fetch(
            `${process.env.REACT_APP_API_URL}/api/semesters/${semesterId}`
        )
            .then((res) => res.json())
            .then((data) => {

                console.log("Semester:", data);

                if (data.success) {

                    setSemester(data.semester);

                } else {

                    alert(
                        data.message ||
                        "Semester not found."
                    );

                    navigate(
                        "/admin/semesters"
                    );

                }

            })
            .catch((err) => {

                console.error(
                    "Semester View Error:",
                    err
                );

                alert(
                    "Server error. Please try again."
                );

                navigate(
                    "/admin/semesters"
                );

            })
            .finally(() => {

                setLoading(false);

            });

    }, [semesterId, navigate]);


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (
            <div className="semester-view-loading">
                Loading semester...
            </div>
        );

    }


    if (!semester) {

        return null;

    }


    // =====================================================
    // DATE FORMAT
    // =====================================================

    const formatDate = (date) => {

        if (!date) return "-";

        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );

    };


    return (

        <div className="admin-semester-view-page">


            {/* =================================================
                BACK
            ================================================= */}

            <button
                className="semester-view-back"
                onClick={() =>
                    navigate(
                        "/admin/semesters"
                    )
                }
            >

                <FaArrowLeft />

                Back to Semesters

            </button>


            {/* =================================================
                MAIN CARD
            ================================================= */}

            <div className="semester-view-card">


                {/* HEADER */}

                <div className="semester-view-header">

                    <div className="semester-view-title">

                        <div className="semester-view-icon">

                            <FaGraduationCap />

                        </div>

                        <div>

                            <h1>
                                {semester.semester}
                            </h1>

                            <p>
                                Semester Information
                            </p>

                        </div>

                    </div>


                    <span
                        className={`semester-view-status ${
                            semester.status
                        }`}
                    >

                        <FaCheckCircle />

                        {semester.status === "active"
                            ? "Active"
                            : "Inactive"}

                    </span>

                </div>


                {/* =================================================
                    INFORMATION
                ================================================= */}

                <div className="semester-information">


                    <div className="semester-info-item">

                        <span>
                            Semester
                        </span>

                        <strong>
                            {semester.semester}
                        </strong>

                    </div>


                    <div className="semester-info-item">

                        <span>
                            Academic Year
                        </span>

                        <strong>
                            {semester.academicYear}
                        </strong>

                    </div>


                    <div className="semester-info-item">

                        <span>
                            Start Date
                        </span>

                        <strong>

                            <FaCalendarAlt />

                            {formatDate(
                                semester.startDate
                            )}

                        </strong>

                    </div>


                    <div className="semester-info-item">

                        <span>
                            End Date
                        </span>

                        <strong>

                            <FaCalendarAlt />

                            {formatDate(
                                semester.endDate
                            )}

                        </strong>

                    </div>


                    <div className="semester-info-item">

                        <span>
                            Status
                        </span>

                        <strong>

                            {semester.status === "active"
                                ? "Active"
                                : "Inactive"}

                        </strong>

                    </div>


                    <div className="semester-info-item">

                        <span>
                            Created On
                        </span>

                        <strong>

                            {formatDate(
                                semester.createdAt
                            )}

                        </strong>

                    </div>


                </div>


                {/* =================================================
                    ACTIONS
                ================================================= */}

                <div className="semester-view-actions">

                    <button
                        className="semester-view-edit"
                        onClick={() =>
                            navigate(
                                `/admin/semesters/edit/${semester._id}`
                            )
                        }
                    >
                        Edit Semester
                    </button>


                    <button
                        className="semester-view-cancel"
                        onClick={() =>
                            navigate(
                                "/admin/semesters"
                            )
                        }
                    >
                        Close
                    </button>

                </div>

            </div>

        </div>

    );

}