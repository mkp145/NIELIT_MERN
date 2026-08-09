import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaArrowLeft,
    FaChartBar,
    FaUsers,
    FaGraduationCap,
    FaMoneyBillWave,
    FaClipboardCheck,
    FaDownload,
    FaSyncAlt
} from "react-icons/fa";

import "./AdminReports.css";

export default function AdminReports() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [report, setReport] = useState({
        students: 0,
        teachers: 0,
        courses: 0,
        attendance: 0,
        passed: 0,
        failed: 0,
        feesCollected: 0,
        pendingFees: 0
    });


    // =====================================================
    // LOAD REPORT
    // =====================================================

    const loadReports = async () => {

        try {

            setLoading(true);

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/admin/reports`
            );

            const data = await res.json();

            if (data.success) {

                setReport({
                    students:
                        data.report?.students || 0,

                    teachers:
                        data.report?.teachers || 0,

                    courses:
                        data.report?.courses || 0,

                    attendance:
                        data.report?.attendance || 0,

                    passed:
                        data.report?.passed || 0,

                    failed:
                        data.report?.failed || 0,

                    feesCollected:
                        data.report?.feesCollected || 0,

                    pendingFees:
                        data.report?.pendingFees || 0
                });

            }

        } catch (error) {

            console.error(
                "Reports Error:",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadReports();

    }, []);


    // =====================================================
    // DOWNLOAD REPORT
    // =====================================================

    const handleDownload = () => {

        window.print();

    };


    // =====================================================
    // STAT CARD
    // =====================================================

    const StatCard = ({
        icon,
        title,
        value,
        className
    }) => {

        return (

            <div
                className={`report-stat-card ${className || ""}`}
            >

                <div className="report-stat-icon">

                    {icon}

                </div>

                <div>

                    <p>
                        {title}
                    </p>

                    <h2>
                        {loading
                            ? "..."
                            : value}

                    </h2>

                </div>

            </div>

        );

    };


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="admin-reports-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="reports-header">


                <div>

                    <button
                        className="reports-back"
                        onClick={() =>
                            navigate(
                                "/admin/dashboard"
                            )
                        }
                    >

                        <FaArrowLeft />

                        Back to Dashboard

                    </button>


                    <div className="reports-title">

                        <div className="reports-title-icon">

                            <FaChartBar />

                        </div>


                        <div>

                            <h1>
                                Reports
                            </h1>

                            <p>
                                View overall university
                                performance and statistics
                            </p>

                        </div>

                    </div>

                </div>


                <div className="reports-header-actions">

                    <button
                        className="reports-refresh-btn"
                        onClick={loadReports}
                        disabled={loading}
                        title="Refresh"
                    >

                        <FaSyncAlt />

                    </button>


                    <button
                        className="reports-download-btn"
                        onClick={
                            handleDownload
                        }
                    >

                        <FaDownload />

                        Download Report

                    </button>

                </div>

            </div>


            {/* =================================================
                OVERVIEW
            ================================================= */}

            <div className="reports-section-title">

                <h2>
                    Overview
                </h2>

                <span>
                    Current system statistics
                </span>

            </div>


            <div className="reports-stat-grid">


                <StatCard
                    icon={<FaUsers />}
                    title="Total Students"
                    value={report.students}
                    className="students"
                />


                <StatCard
                    icon={<FaGraduationCap />}
                    title="Total Teachers"
                    value={report.teachers}
                    className="teachers"
                />


                <StatCard
                    icon={<FaClipboardCheck />}
                    title="Total Courses"
                    value={report.courses}
                    className="courses"
                />


                <StatCard
                    icon={<FaClipboardCheck />}
                    title="Attendance"
                    value={`${report.attendance}%`}
                    className="attendance"
                />

            </div>


            {/* =================================================
                ACADEMIC REPORT
            ================================================= */}

            <div className="reports-content-grid">


                <div className="reports-card">


                    <div className="reports-card-header">

                        <div>

                            <h2>
                                Academic Performance
                            </h2>

                            <p>
                                Examination result
                                overview
                            </p>

                        </div>


                        <div className="reports-card-icon">

                            <FaGraduationCap />

                        </div>

                    </div>


                    <div className="result-summary">


                        <div className="result-box passed">

                            <span>
                                Passed
                            </span>

                            <strong>
                                {loading
                                    ? "..."
                                    : report.passed}
                            </strong>

                        </div>


                        <div className="result-box failed">

                            <span>
                                Failed
                            </span>

                            <strong>
                                {loading
                                    ? "..."
                                    : report.failed}
                            </strong>

                        </div>

                    </div>


                    <div className="result-bar">

                        <div
                            className="result-bar-passed"
                            style={{
                                width:
                                    report.passed +
                                    report.failed
                                        ? `${(
                                            report.passed /
                                            (
                                                report.passed +
                                                report.failed
                                            )
                                        ) * 100}%`
                                        : "0%"
                            }}
                        />

                    </div>

                </div>


                {/* =================================================
                    FEES
                ================================================= */}

                <div className="reports-card">


                    <div className="reports-card-header">

                        <div>

                            <h2>
                                Fee Collection
                            </h2>

                            <p>
                                Financial overview
                            </p>

                        </div>


                        <div className="reports-card-icon">

                            <FaMoneyBillWave />

                        </div>

                    </div>


                    <div className="fee-summary">


                        <div>

                            <span>
                                Collected
                            </span>

                            <strong>
                                ₹
                                {Number(
                                    report.feesCollected
                                ).toLocaleString("en-IN")}
                            </strong>

                        </div>


                        <div>

                            <span>
                                Pending
                            </span>

                            <strong>
                                ₹
                                {Number(
                                    report.pendingFees
                                ).toLocaleString("en-IN")}
                            </strong>

                        </div>

                    </div>

                </div>

            </div>


            {/* =================================================
                QUICK REPORTS
            ================================================= */}

            <div className="reports-card quick-reports">


                <div className="reports-card-header">

                    <div>

                        <h2>
                            Quick Reports
                        </h2>

                        <p>
                            Open detailed reports
                        </p>

                    </div>

                </div>


                <div className="quick-report-grid">


                    <button
                        onClick={() =>
                            navigate(
                                "/admin/students"
                            )
                        }
                    >

                        <FaUsers />

                        <span>
                            Student Report
                        </span>

                    </button>


                    <button
                        onClick={() =>
                            navigate(
                                "/admin/results"
                            )
                        }
                    >

                        <FaGraduationCap />

                        <span>
                            Result Report
                        </span>

                    </button>


                    <button
                        onClick={() =>
                            navigate(
                                "/admin/attendance"
                            )
                        }
                    >

                        <FaClipboardCheck />

                        <span>
                            Attendance Report
                        </span>

                    </button>


                    <button
                        onClick={() =>
                            navigate(
                                "/admin/fees"
                            )
                        }
                    >

                        <FaMoneyBillWave />

                        <span>
                            Fee Report
                        </span>

                    </button>

                </div>

            </div>

        </div>

    );

}