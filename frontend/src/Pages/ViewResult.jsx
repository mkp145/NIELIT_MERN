import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FaArrowLeft,
    FaGraduationCap,
    FaUser,
    FaBook,
    FaCheckCircle,
    FaTimesCircle
} from "react-icons/fa";
import Sidebar from "../Components/Sidebar";
import "./ViewResult.css";

export default function ViewResult() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [open, setOpen] = useState(false);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadResult = async () => {

            try {

                const response = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/results/${id}`
                );

                const data = await response.json();

                if (data.success) {

                    setResult(
                        data.result
                    );

                } else {

                    alert(
                        data.message ||
                        "Result not found."
                    );

                    navigate("/admin/results");

                }

            } catch (error) {

                console.error(
                    "View Result Error:",
                    error
                );

                alert(
                    "Unable to load result."
                );

                navigate("/admin/results");

            } finally {

                setLoading(false);

            }

        };

        loadResult();

    }, [id, navigate]);


    if (loading) {

        return (
            <div className="view-result-loading">

                <FaGraduationCap />

                <h2>
                    Loading Result...
                </h2>

            </div>
        );

    }


    if (!result) {
        return null;
    }


    const percentage =
        result.percentage !== undefined
            ? Number(result.percentage)
            : result.maxMarks
                ? Math.round(
                    (Number(result.marksObtained) /
                        Number(result.maxMarks)) *
                    100
                )
                : 0;


    const status =
        result.status
            ? String(result.status).toLowerCase()
            : percentage >= 40
                ? "pass"
                : "fail";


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

                <div className="view-result-page">


                    {/* HEADER */}

                    <div className="view-result-header">

                        <button
                            className="view-result-back"
                            onClick={() =>
                                navigate(
                                    "/admin/results"
                                )
                            }
                        >

                            <FaArrowLeft />

                            Back to Results

                        </button>


                        <div className="view-result-title">

                            <div className="view-result-icon">

                                <FaGraduationCap />

                            </div>

                            <div>

                                <h1>
                                    Result Details
                                </h1>

                                <p>
                                    View complete examination result
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* RESULT CARD */}

                    <div className="view-result-card">


                        {/* STUDENT */}

                        <div className="view-result-student">

                            <div className="student-result-avatar">

                                <FaUser />

                            </div>

                            <div>

                                <h2>
                                    {
                                        result.studentName ||
                                        "-"
                                    }
                                </h2>

                                <p>
                                    Student ID:{" "}
                                    {
                                        result.studentId ||
                                        result.rollNo ||
                                        "-"
                                    }
                                </p>

                            </div>

                        </div>


                        {/* ACADEMIC */}

                        <div className="view-result-section">

                            <h3>
                                <FaBook />
                                Academic Information
                            </h3>


                            <div className="view-result-grid">

                                <div>
                                    <span>
                                        Course
                                    </span>

                                    <strong>
                                        {
                                            result.course ||
                                            "-"
                                        }
                                    </strong>
                                </div>


                                <div>
                                    <span>
                                        Semester
                                    </span>

                                    <strong>
                                        {
                                            result.semester ||
                                            "-"
                                        }
                                    </strong>
                                </div>


                                <div>
                                    <span>
                                        Subject
                                    </span>

                                    <strong>
                                        {
                                            result.subject ||
                                            "-"
                                        }
                                    </strong>
                                </div>


                                <div>
                                    <span>
                                        Subject Code
                                    </span>

                                    <strong>
                                        {
                                            result.subjectCode ||
                                            "-"
                                        }
                                    </strong>
                                </div>

                            </div>

                        </div>


                        {/* MARKS */}

                        <div className="view-result-section">

                            <h3>
                                Examination Result
                            </h3>


                            <div className="view-result-marks">

                                <div className="result-mark-box">

                                    <span>
                                        Marks Obtained
                                    </span>

                                    <strong>
                                        {
                                            result.marksObtained ??
                                            "-"
                                        }
                                    </strong>

                                </div>


                                <div className="result-mark-box">

                                    <span>
                                        Maximum Marks
                                    </span>

                                    <strong>
                                        {
                                            result.maxMarks ??
                                            "-"
                                        }
                                    </strong>

                                </div>


                                <div className="result-mark-box">

                                    <span>
                                        Percentage
                                    </span>

                                    <strong>
                                        {percentage}%
                                    </strong>

                                </div>


                                <div
                                    className={`result-mark-box result-status-box ${status}`}
                                >

                                    <span>
                                        Status
                                    </span>

                                    <strong>

                                        {status === "pass"
                                            ? (
                                                <>
                                                    <FaCheckCircle />
                                                    Passed
                                                </>
                                            )
                                            : (
                                                <>
                                                    <FaTimesCircle />
                                                    Failed
                                                </>
                                            )}

                                    </strong>

                                </div>

                            </div>

                        </div>


                        {/* ACTIONS */}

                        <div className="view-result-actions">

                            <button
                                className="view-result-edit"
                                onClick={() =>
                                    navigate(
                                        `/admin/results/edit/${id}`
                                    )
                                }
                            >
                                Edit Result
                            </button>


                            <button
                                className="view-result-close"
                                onClick={() =>
                                    navigate(
                                        "/admin/results"
                                    )
                                }
                            >
                                Back
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}