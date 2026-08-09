import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FaArrowLeft,
    FaSave,
    FaGraduationCap
} from "react-icons/fa";
import Sidebar from "../Components/Sidebar";
import "./EditResult.css";

export default function EditResult() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [studentName, setStudentName] = useState("");
    const [studentId, setStudentId] = useState("");
    const [subject, setSubject] = useState("");
    const [subjectCode, setSubjectCode] = useState("");
    const [course, setCourse] = useState("");
    const [semester, setSemester] = useState("");
    const [marksObtained, setMarksObtained] = useState("");
    const [maxMarks, setMaxMarks] = useState("100");


    // =================================================
    // LOAD RESULT
    // =================================================

    useEffect(() => {

        const loadResult = async () => {

            try {

                const response = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/results/${id}`
                );

                const data = await response.json();

                if (!data.success || !data.result) {

                    alert(
                        data.message ||
                        "Result not found."
                    );

                    navigate("/admin/results");
                    return;
                }

                const result = data.result;

                setStudentName(
                    result.studentName || ""
                );

                setStudentId(
                    result.studentId ||
                    result.rollNo ||
                    ""
                );

                setSubject(
                    result.subject || ""
                );

                setSubjectCode(
                    result.subjectCode || ""
                );

                setCourse(
                    result.course || ""
                );

                setSemester(
                    result.semester !== undefined &&
                    result.semester !== null
                        ? String(result.semester)
                        : ""
                );

                setMarksObtained(
                    result.marksObtained !== undefined &&
                    result.marksObtained !== null
                        ? String(result.marksObtained)
                        : ""
                );

                setMaxMarks(
                    result.maxMarks !== undefined &&
                    result.maxMarks !== null
                        ? String(result.maxMarks)
                        : "100"
                );

            } catch (error) {

                console.error(
                    "Load Result Error:",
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


    // =================================================
    // PERCENTAGE
    // =================================================

    const percentage =
        maxMarks &&
        Number(maxMarks) > 0 &&
        marksObtained !== ""
            ? Math.round(
                (
                    Number(marksObtained) /
                    Number(maxMarks)
                ) * 100
            )
            : 0;


    // =================================================
    // VALIDATION
    // =================================================

    const validateForm = () => {

        if (!studentName.trim()) {
            alert("Please enter student name.");
            return false;
        }

        if (!studentId.trim()) {
            alert("Please enter student ID.");
            return false;
        }

        if (!subject.trim()) {
            alert("Please enter subject name.");
            return false;
        }

        if (!subjectCode.trim()) {
            alert("Please enter subject code.");
            return false;
        }

        if (!course.trim()) {
            alert("Please enter course.");
            return false;
        }

        if (!semester) {
            alert("Please select semester.");
            return false;
        }

        if (
            marksObtained === "" ||
            Number(marksObtained) < 0
        ) {
            alert("Please enter valid marks obtained.");
            return false;
        }

        if (
            maxMarks === "" ||
            Number(maxMarks) <= 0
        ) {
            alert("Please enter valid maximum marks.");
            return false;
        }

        if (
            Number(marksObtained) >
            Number(maxMarks)
        ) {
            alert(
                "Marks obtained cannot be greater than maximum marks."
            );
            return false;
        }

        return true;
    };


    // =================================================
    // UPDATE RESULT
    // =================================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setSaving(true);

        try {

            const response = await fetch(
                `${process.env.REACT_APP_API_URL}/api/results/${id}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        studentName:
                            studentName.trim(),

                        studentId:
                            studentId.trim(),

                        subject:
                            subject.trim(),

                        subjectCode:
                            subjectCode.trim(),

                        course:
                            course.trim(),

                        semester:
                            Number(semester),

                        marksObtained:
                            Number(
                                marksObtained
                            ),

                        maxMarks:
                            Number(maxMarks),

                        percentage:
                            percentage,

                        status:
                            percentage >= 40
                                ? "pass"
                                : "fail"

                    })
                }
            );

            const data =
                await response.json();

            if (data.success) {

                alert(
                    "Result updated successfully."
                );

                navigate(
                    `/admin/results/${id}`
                );

            } else {

                alert(
                    data.message ||
                    "Failed to update result."
                );

            }

        } catch (error) {

            console.error(
                "Update Result Error:",
                error
            );

            alert(
                "Server error. Please try again."
            );

        } finally {

            setSaving(false);

        }

    };


    // =================================================
    // LOADING
    // =================================================

    if (loading) {

        return (

            <div className="edit-result-loading">

                <FaGraduationCap />

                <h2>
                    Loading Result...
                </h2>

            </div>

        );

    }


    // =================================================
    // UI
    // =================================================

    return (

        <div
            className={
                `dashboard-container ${
                    open
                        ? "sidebar-open"
                        : ""
                }`
            }
        >

            <Sidebar
                open={open}
                setOpen={setOpen}
            />


            <div className="dashboard-content">

                <div className="edit-result-page">


                    {/* HEADER */}

                    <div className="edit-result-header">

                        <button
                            className="edit-result-back"
                            onClick={() =>
                                navigate(
                                    `/admin/results/${id}`
                                )
                            }
                        >

                            <FaArrowLeft />

                            Back to Result

                        </button>


                        <div className="edit-result-title">

                            <div className="edit-result-icon">

                                <FaGraduationCap />

                            </div>

                            <div>

                                <h1>
                                    Edit Result
                                </h1>

                                <p>
                                    Update student examination result details.
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* FORM */}

                    <form
                        className="edit-result-card"
                        onSubmit={
                            handleSubmit
                        }
                    >


                        {/* STUDENT */}

                        <div className="edit-result-section">

                            <h2>
                                Student Information
                            </h2>

                            <div className="edit-result-grid">

                                <div className="edit-result-group">

                                    <label>
                                        Student Name *
                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            studentName
                                        }
                                        onChange={(e) =>
                                            setStudentName(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>


                                <div className="edit-result-group">

                                    <label>
                                        Student ID *
                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            studentId
                                        }
                                        onChange={(e) =>
                                            setStudentId(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>

                            </div>

                        </div>


                        {/* ACADEMIC */}

                        <div className="edit-result-section">

                            <h2>
                                Academic Information
                            </h2>

                            <div className="edit-result-grid">

                                <div className="edit-result-group">

                                    <label>
                                        Subject *
                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            subject
                                        }
                                        onChange={(e) =>
                                            setSubject(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>


                                <div className="edit-result-group">

                                    <label>
                                        Subject Code *
                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            subjectCode
                                        }
                                        onChange={(e) =>
                                            setSubjectCode(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>


                                <div className="edit-result-group">

                                    <label>
                                        Course *
                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            course
                                        }
                                        onChange={(e) =>
                                            setCourse(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>


                                <div className="edit-result-group">

                                    <label>
                                        Semester *
                                    </label>

                                    <select
                                        value={
                                            semester
                                        }
                                        onChange={(e) =>
                                            setSemester(
                                                e.target.value
                                            )
                                        }
                                    >

                                        <option value="">
                                            Select Semester
                                        </option>

                                        {[1, 2, 3, 4, 5, 6, 7, 8].map(
                                            (item) => (

                                                <option
                                                    key={item}
                                                    value={item}
                                                >
                                                    Semester {item}
                                                </option>

                                            )
                                        )}

                                    </select>

                                </div>

                            </div>

                        </div>


                        {/* MARKS */}

                        <div className="edit-result-section">

                            <h2>
                                Examination Marks
                            </h2>

                            <div className="edit-result-grid">

                                <div className="edit-result-group">

                                    <label>
                                        Marks Obtained *
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        value={
                                            marksObtained
                                        }
                                        onChange={(e) =>
                                            setMarksObtained(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>


                                <div className="edit-result-group">

                                    <label>
                                        Maximum Marks *
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        value={
                                            maxMarks
                                        }
                                        onChange={(e) =>
                                            setMaxMarks(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>


                                <div className="edit-result-preview">

                                    <span>
                                        Percentage
                                    </span>

                                    <strong>
                                        {percentage}%
                                    </strong>

                                </div>


                                <div className="edit-result-preview">

                                    <span>
                                        Status
                                    </span>

                                    <strong
                                        className={
                                            percentage >= 40
                                                ? "pass"
                                                : "fail"
                                        }
                                    >

                                        {percentage >= 40
                                            ? "Passed"
                                            : "Failed"}

                                    </strong>

                                </div>

                            </div>

                        </div>


                        {/* ACTIONS */}

                        <div className="edit-result-actions">

                            <button
                                type="button"
                                className="edit-result-cancel"
                                onClick={() =>
                                    navigate(
                                        `/admin/results/${id}`
                                    )
                                }
                            >
                                Cancel
                            </button>


                            <button
                                type="submit"
                                className="edit-result-save"
                                disabled={saving}
                            >

                                <FaSave />

                                {saving
                                    ? "Updating..."
                                    : "Update Result"}

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );
}