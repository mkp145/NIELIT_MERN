import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaGraduationCap,
    FaArrowLeft,
    FaSave,
    FaUndo
} from "react-icons/fa";

import "./AddResult.css";


export default function AddResult() {

    const navigate = useNavigate();


    // =====================================================
    // FORM STATE
    // =====================================================

    const [formData, setFormData] = useState({

        studentId: "",

        studentName: "",

        course: "",

        semester: "",

        subject: "",

        subjectCode: "",

        marksObtained: "",

        maxMarks: "100"

    });


    const [loading, setLoading] =
        useState(false);


    // =====================================================
    // HANDLE INPUT
    // =====================================================

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;


        setFormData((prev) => ({

            ...prev,

            [name]: value

        }));

    };


    // =====================================================
    // CALCULATE PERCENTAGE
    // =====================================================

    const obtained =
        Number(formData.marksObtained);

    const maximum =
        Number(formData.maxMarks);


    let percentage = 0;


    if (
        formData.marksObtained !== "" &&
        formData.maxMarks !== "" &&
        Number.isFinite(obtained) &&
        Number.isFinite(maximum) &&
        maximum > 0 &&
        obtained >= 0
    ) {

        percentage =
            Number(
                (
                    (obtained / maximum) *
                    100
                ).toFixed(2)
            );

    }


    const status =
        percentage >= 40
            ? "Pass"
            : "Failed";


    // =====================================================
    // VALIDATE TEXT VALUE
    // =====================================================

    const isInvalidValue = (value) => {

        if (value === null || value === undefined) {
            return true;
        }

        const text = String(value).trim();

        if (!text) {
            return true;
        }

        const lower = text.toLowerCase();

        // Known invalid placeholder values
        const invalidValues = [
            "-1",
            "undefined",
            "null",
            "none",
            "n/a",
            "na",
            "null",
            "test"
        ];

        if (invalidValues.includes(lower)) {
            return true;
        }

        // Reject values beginning with "-" such as:
        // -da
        // -abc
        // -101
        if (/^-[a-zA-Z0-9]/.test(text)) {
            return true;
        }

        return false;
    };


    // =====================================================
    // VALIDATE FORM
    // =====================================================

    const validateForm = () => {

        const {
            studentId,
            studentName,
            course,
            semester,
            subject,
            subjectCode,
            marksObtained,
            maxMarks
        } = formData;


        // ================================================
        // STUDENT ID
        // ================================================

        if (!studentId.trim()) {

            alert(
                "Please enter Student ID."
            );

            return false;

        }


        if (isInvalidValue(studentId)) {

            alert(
                "Please enter a valid Student ID."
            );

            return false;

        }


        if (studentId.trim().length < 3) {

            alert(
                "Student ID must contain at least 3 characters."
            );

            return false;

        }


        // ================================================
        // STUDENT NAME
        // ================================================

        if (!studentName.trim()) {

            alert(
                "Please enter student name."
            );

            return false;

        }


        if (isInvalidValue(studentName)) {

            alert(
                "Please enter a valid student name."
            );

            return false;

        }


        if (studentName.trim().length < 2) {

            alert(
                "Student name is too short."
            );

            return false;

        }


        // ================================================
        // COURSE
        // ================================================

        if (!course.trim()) {

            alert(
                "Please enter course."
            );

            return false;

        }


        if (isInvalidValue(course)) {

            alert(
                "Please enter a valid course."
            );

            return false;

        }


        // ================================================
        // SEMESTER
        // ================================================

        if (!semester) {

            alert(
                "Please select a semester."
            );

            return false;

        }


        const semesterNumber =
            Number(semester);


        if (
            !Number.isInteger(
                semesterNumber
            ) ||
            semesterNumber < 1 ||
            semesterNumber > 8
        ) {

            alert(
                "Semester must be between 1 and 8."
            );

            return false;

        }


        // ================================================
        // SUBJECT
        // ================================================

        if (!subject.trim()) {

            alert(
                "Please enter subject."
            );

            return false;

        }


        if (isInvalidValue(subject)) {

            alert(
                "Please enter a valid subject."
            );

            return false;

        }


        // ================================================
        // SUBJECT CODE
        // ================================================

        if (!subjectCode.trim()) {

            alert(
                "Please enter subject code."
            );

            return false;

        }


        if (isInvalidValue(subjectCode)) {

            alert(
                "Please enter a valid subject code."
            );

            return false;

        }


        // ================================================
        // MARKS OBTAINED
        // ================================================

        if (
            marksObtained === ""
        ) {

            alert(
                "Please enter marks obtained."
            );

            return false;

        }


        if (!Number.isFinite(obtained)) {

            alert(
                "Marks obtained must be a valid number."
            );

            return false;

        }


        if (obtained < 0) {

            alert(
                "Marks obtained cannot be negative."
            );

            return false;

        }


        // ================================================
        // MAXIMUM MARKS
        // ================================================

        if (
            maxMarks === ""
        ) {

            alert(
                "Please enter maximum marks."
            );

            return false;

        }


        if (!Number.isFinite(maximum)) {

            alert(
                "Maximum marks must be a valid number."
            );

            return false;

        }


        if (maximum <= 0) {

            alert(
                "Maximum marks must be greater than 0."
            );

            return false;

        }


        // ================================================
        // COMPARE MARKS
        // ================================================

        if (obtained > maximum) {

            alert(
                `Marks obtained cannot be greater than ${maximum}.`
            );

            return false;

        }


        // ================================================
        // FINAL PERCENTAGE CHECK
        // ================================================

        if (
            percentage < 0 ||
            percentage > 100
        ) {

            alert(
                "Invalid percentage."
            );

            return false;

        }


        return true;

    };


    // =====================================================
    // SUBMIT
    // =====================================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        // Validate before sending

        if (!validateForm()) {

            return;

        }


        setLoading(true);


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/results`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        studentId:
                            formData.studentId.trim(),

                        studentName:
                            formData.studentName.trim(),

                        course:
                            formData.course.trim(),

                        semester:
                            Number(
                                formData.semester
                            ),

                        subject:
                            formData.subject.trim(),

                        subjectCode:
                            formData.subjectCode.trim(),

                        marksObtained:
                            Number(
                                formData.marksObtained
                            ),

                        maxMarks:
                            Number(
                                formData.maxMarks
                            )

                    })

                }
            );


            const data =
                await res.json();


            // =================================================
            // SERVER ERROR
            // =================================================

            if (!res.ok) {

                alert(
                    data.message ||
                    "Failed to save result."
                );

                return;

            }


            // =================================================
            // SUCCESS
            // =================================================

            if (data.success) {

                alert(
                    "Result saved successfully."
                );


                navigate(
                    "/admin/results"
                );


                return;

            }


            alert(
                data.message ||
                "Failed to save result."
            );

        } catch (error) {

            console.error(
                "Add Result Error:",
                error
            );


            alert(
                "Unable to connect to server."
            );

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // RESET FORM
    // =====================================================

    const handleReset = () => {

        setFormData({

            studentId: "",

            studentName: "",

            course: "",

            semester: "",

            subject: "",

            subjectCode: "",

            marksObtained: "",

            maxMarks: "100"

        });

    };


    // =====================================================
    // BACK
    // =====================================================

    const handleBack = () => {

        if (loading) {

            return;

        }

        navigate(
            "/admin/results"
        );

    };


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="add-result-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="add-result-header">

                <button
                    type="button"
                    className="add-result-back"
                    onClick={handleBack}
                >

                    <FaArrowLeft />

                    Back to Results

                </button>


                <div className="add-result-title">

                    <div className="add-result-icon">

                        <FaGraduationCap />

                    </div>


                    <div>

                        <h1>
                            Add Result
                        </h1>

                        <p>
                            Enter examination result details
                        </p>

                    </div>

                </div>

            </div>


            {/* =================================================
                FORM CARD
            ================================================= */}

            <form
                className="add-result-card"
                onSubmit={handleSubmit}
            >


                {/* =================================================
                    STUDENT INFORMATION
                ================================================= */}

                <div className="add-result-section">

                    <h2>
                        Student Information
                    </h2>


                    <div className="add-result-grid">


                        {/* STUDENT ID */}

                        <div className="add-result-group">

                            <label>
                                Student ID *
                            </label>

                            <input
                                type="text"
                                name="studentId"
                                value={
                                    formData.studentId
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter student ID"
                                autoComplete="off"
                            />

                        </div>


                        {/* STUDENT NAME */}

                        <div className="add-result-group">

                            <label>
                                Student Name *
                            </label>

                            <input
                                type="text"
                                name="studentName"
                                value={
                                    formData.studentName
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter student name"
                                autoComplete="off"
                            />

                        </div>


                    </div>

                </div>


                {/* =================================================
                    ACADEMIC INFORMATION
                ================================================= */}

                <div className="add-result-section">

                    <h2>
                        Academic Information
                    </h2>


                    <div className="add-result-grid">


                        {/* SUBJECT */}

                        <div className="add-result-group">

                            <label>
                                Subject *
                            </label>

                            <input
                                type="text"
                                name="subject"
                                value={
                                    formData.subject
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter subject name"
                                autoComplete="off"
                            />

                        </div>


                        {/* SUBJECT CODE */}

                        <div className="add-result-group">

                            <label>
                                Subject Code *
                            </label>

                            <input
                                type="text"
                                name="subjectCode"
                                value={
                                    formData.subjectCode
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter subject code"
                                autoComplete="off"
                            />

                        </div>


                        {/* COURSE */}

                        <div className="add-result-group">

                            <label>
                                Course *
                            </label>

                            <input
                                type="text"
                                name="course"
                                value={
                                    formData.course
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter course"
                                autoComplete="off"
                            />

                        </div>


                        {/* SEMESTER */}

                        <div className="add-result-group">

                            <label>
                                Semester *
                            </label>

                            <select
                                name="semester"
                                value={
                                    formData.semester
                                }
                                onChange={
                                    handleChange
                                }
                            >

                                <option value="">
                                    Select Semester
                                </option>

                                <option value="1">
                                    Semester 1
                                </option>

                                <option value="2">
                                    Semester 2
                                </option>

                                <option value="3">
                                    Semester 3
                                </option>

                                <option value="4">
                                    Semester 4
                                </option>

                                <option value="5">
                                    Semester 5
                                </option>

                                <option value="6">
                                    Semester 6
                                </option>

                                <option value="7">
                                    Semester 7
                                </option>

                                <option value="8">
                                    Semester 8
                                </option>

                            </select>

                        </div>


                    </div>

                </div>


                {/* =================================================
                    EXAMINATION MARKS
                ================================================= */}

                <div className="add-result-section">

                    <h2>
                        Examination Marks
                    </h2>


                    <div className="add-result-grid">


                        {/* MARKS OBTAINED */}

                        <div className="add-result-group">

                            <label>
                                Marks Obtained *
                            </label>

                            <input
                                type="number"
                                name="marksObtained"
                                value={
                                    formData.marksObtained
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter marks"
                                min="0"
                                step="0.01"
                            />

                        </div>


                        {/* MAXIMUM MARKS */}

                        <div className="add-result-group">

                            <label>
                                Maximum Marks *
                            </label>

                            <input
                                type="number"
                                name="maxMarks"
                                value={
                                    formData.maxMarks
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Maximum marks"
                                min="1"
                                step="1"
                            />

                        </div>


                        {/* PERCENTAGE */}

                        <div className="add-result-group">

                            <div className="add-result-preview">

                                <span>
                                    Percentage
                                </span>

                                <strong>
                                    {percentage}%
                                </strong>

                            </div>

                        </div>


                        {/* STATUS */}

                        <div className="add-result-group">

                            <div className="add-result-preview">

                                <span>
                                    Result Status
                                </span>

                                <strong
                                    className={
                                        percentage >= 40
                                            ? "pass"
                                            : "fail"
                                    }
                                >

                                    {status}

                                </strong>

                            </div>

                        </div>


                    </div>

                </div>


                {/* =================================================
                    ACTIONS
                ================================================= */}

                <div className="add-result-actions">


                    {/* RESET */}

                    <button
                        type="button"
                        onClick={handleReset}
                        disabled={loading}
                        className="add-result-reset"
                    >

                        <FaUndo />

                        Reset

                    </button>


                    {/* SAVE */}

                    <button
                        type="submit"
                        disabled={loading}
                        className="add-result-save"
                    >

                        <FaSave />

                        {loading
                            ? "Saving..."
                            : "Save Result"}

                    </button>


                </div>


            </form>

        </div>

    );

}