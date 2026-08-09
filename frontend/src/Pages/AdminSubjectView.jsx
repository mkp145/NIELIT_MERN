import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FaBook,
    FaArrowLeft,
    FaEdit,
    FaGraduationCap,
    FaBuilding,
    FaLayerGroup,
    FaStar,
    FaInfoCircle
} from "react-icons/fa";
import "./AdminSubjectView.css";

export default function AdminSubjectView() {

    const { subjectId } = useParams();
    const navigate = useNavigate();

    const [subject, setSubject] = useState(null);
    const [loading, setLoading] = useState(true);

    // =====================================================
    // LOAD SUBJECT
    // =====================================================

    const loadSubject = async () => {

        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/subjects/${subjectId}`
            );

            const data = await res.json();

            if (data.success) {

                setSubject(data.subject);

            } else {

                alert(
                    data.message ||
                    "Subject not found."
                );

                navigate("/admin/subjects");

            }

        } catch (err) {

            console.error(
                "Load Subject Error:",
                err
            );

            alert(
                "Server Error. Unable to load subject."
            );

            navigate("/admin/subjects");

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // LOAD ON PAGE OPEN
    // =====================================================

    useEffect(() => {

        loadSubject();

    }, [subjectId]);


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="admin-subject-view">

                <div className="subject-view-loading">

                    <FaBook />

                    <p>
                        Loading subject details...
                    </p>

                </div>

            </div>

        );

    }


    // =====================================================
    // SUBJECT NOT FOUND
    // =====================================================

    if (!subject) {

        return (

            <div className="admin-subject-view">

                <div className="subject-not-found">

                    <FaInfoCircle />

                    <h2>
                        Subject Not Found
                    </h2>

                    <button
                        onClick={() =>
                            navigate(
                                "/admin/subjects"
                            )
                        }
                    >
                        Back to Subjects
                    </button>

                </div>

            </div>

        );

    }


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="admin-subject-view">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="subject-view-header">

                <button
                    className="subject-view-back"
                    onClick={() =>
                        navigate(
                            "/admin/subjects"
                        )
                    }
                >

                    <FaArrowLeft />

                    Back to Subjects

                </button>


                <div className="subject-view-title">

                    <div className="subject-view-icon">

                        <FaBook />

                    </div>

                    <div>

                        <h1>
                            {subject.subjectName}
                        </h1>

                        <p>
                            {subject.subjectCode}
                        </p>

                    </div>

                </div>


                <button
                    className="subject-view-edit"
                    onClick={() =>
                        navigate(
                            `/admin/subjects/edit/${subject._id}`
                        )
                    }
                >

                    <FaEdit />

                    Edit Subject

                </button>

            </div>


            {/* =================================================
                STATUS
            ================================================= */}

            <div className="subject-view-status-row">

                <span
                    className={`subject-view-status ${
                        subject.status === "active"
                            ? "active"
                            : "inactive"
                    }`}
                >

                    {subject.status === "active"
                        ? "Active"
                        : "Inactive"}

                </span>


                <span className="subject-view-type">

                    {subject.subjectType ||
                        "Theory"}

                </span>

            </div>


            {/* =================================================
                INFORMATION CARDS
            ================================================= */}

            <div className="subject-info-grid">


                {/* COURSE */}

                <div className="subject-info-card">

                    <div className="subject-info-icon">

                        <FaGraduationCap />

                    </div>

                    <div>

                        <span>
                            Course
                        </span>

                        <strong>
                            {subject.course ||
                                "-"}
                        </strong>

                    </div>

                </div>


                {/* DEPARTMENT */}

                <div className="subject-info-card">

                    <div className="subject-info-icon">

                        <FaBuilding />

                    </div>

                    <div>

                        <span>
                            Department
                        </span>

                        <strong>
                            {subject.department ||
                                "-"}
                        </strong>

                    </div>

                </div>


                {/* SEMESTER */}

                <div className="subject-info-card">

                    <div className="subject-info-icon">

                        <FaLayerGroup />

                    </div>

                    <div>

                        <span>
                            Semester
                        </span>

                        <strong>
                            {subject.semester
                                ? `Semester ${subject.semester}`
                                : "-"}
                        </strong>

                    </div>

                </div>


                {/* CREDITS */}

                <div className="subject-info-card">

                    <div className="subject-info-icon">

                        <FaStar />

                    </div>

                    <div>

                        <span>
                            Credits
                        </span>

                        <strong>
                            {subject.credits ??
                                0}
                        </strong>

                    </div>

                </div>

            </div>


            {/* =================================================
                DETAILS
            ================================================= */}

            <div className="subject-details-card">

                <div className="subject-details-header">

                    <FaInfoCircle />

                    <h2>
                        Subject Information
                    </h2>

                </div>


                <div className="subject-details-grid">


                    {/* SUBJECT CODE */}

                    <div className="subject-detail">

                        <span>
                            Subject Code
                        </span>

                        <strong>
                            {subject.subjectCode ||
                                "-"}
                        </strong>

                    </div>


                    {/* SUBJECT NAME */}

                    <div className="subject-detail">

                        <span>
                            Subject Name
                        </span>

                        <strong>
                            {subject.subjectName ||
                                "-"}
                        </strong>

                    </div>


                    {/* COURSE */}

                    <div className="subject-detail">

                        <span>
                            Course
                        </span>

                        <strong>
                            {subject.course ||
                                "-"}
                        </strong>

                    </div>


                    {/* DEPARTMENT */}

                    <div className="subject-detail">

                        <span>
                            Department
                        </span>

                        <strong>
                            {subject.department ||
                                "-"}
                        </strong>

                    </div>


                    {/* SEMESTER */}

                    <div className="subject-detail">

                        <span>
                            Semester
                        </span>

                        <strong>
                            {subject.semester
                                ? `Semester ${subject.semester}`
                                : "-"}
                        </strong>

                    </div>


                    {/* CREDITS */}

                    <div className="subject-detail">

                        <span>
                            Credits
                        </span>

                        <strong>
                            {subject.credits ??
                                0}
                        </strong>

                    </div>


                    {/* SUBJECT TYPE */}

                    <div className="subject-detail">

                        <span>
                            Subject Type
                        </span>

                        <strong>
                            {subject.subjectType ||
                                "Theory"}
                        </strong>

                    </div>


                    {/* STATUS */}

                    <div className="subject-detail">

                        <span>
                            Status
                        </span>

                        <strong
                            className={
                                subject.status ===
                                "active"
                                    ? "detail-active"
                                    : "detail-inactive"
                            }
                        >
                            {subject.status ===
                            "active"
                                ? "Active"
                                : "Inactive"}
                        </strong>

                    </div>

                </div>


                {/* =================================================
                    DESCRIPTION
                ================================================= */}

                <div className="subject-description">

                    <span>
                        Description
                    </span>

                    <p>

                        {subject.description ||
                            "No description available."}

                    </p>

                </div>

            </div>


            {/* =================================================
                BOTTOM ACTION
            ================================================= */}

            <div className="subject-view-bottom">

                <button
                    className="subject-bottom-back"
                    onClick={() =>
                        navigate(
                            "/admin/subjects"
                        )
                    }
                >

                    <FaArrowLeft />

                    Back to Subjects

                </button>


                <button
                    className="subject-bottom-edit"
                    onClick={() =>
                        navigate(
                            `/admin/subjects/edit/${subject._id}`
                        )
                    }
                >

                    <FaEdit />

                    Edit Subject

                </button>

            </div>

        </div>

    );
}