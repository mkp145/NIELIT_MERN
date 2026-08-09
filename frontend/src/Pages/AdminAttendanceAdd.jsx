import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaCalendarCheck,
    FaArrowLeft,
    FaSave
} from "react-icons/fa";

import "./AdminAttendanceAdd.css";


export default function AdminAttendanceAdd() {

    const navigate = useNavigate();


    // =====================================================
    // STATE
    // =====================================================

    const [formData, setFormData] = useState({

        date: "",

        subject: "",

        subjectCode: "",

        course: "",

        semester: "",

        teacher: "",

        present: "",

        absent: ""

    });


    const [loading, setLoading] = useState(false);


    // =====================================================
    // HANDLE CHANGE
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
    // VALIDATION
    // =====================================================

    const validateText = (value) => {

        const regex =
            /^[A-Za-z0-9\s&().,/+-]+$/;

        return regex.test(
            String(value).trim()
        );

    };


    // =====================================================
    // SUBMIT
    // =====================================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        const {
            date,
            subject,
            course,
            semester,
            teacher,
            present,
            absent
        } = formData;


        // Required fields

        if (
            !date ||
            !subject.trim() ||
            !course.trim() ||
            !semester ||
            !teacher.trim() ||
            present === "" ||
            absent === ""
        ) {

            alert(
                "Please fill all required fields."
            );

            return;

        }


        // Text validation

        if (!validateText(subject)) {

            alert(
                "Invalid subject name."
            );

            return;

        }


        if (!validateText(course)) {

            alert(
                "Invalid course name."
            );

            return;

        }


        if (!validateText(teacher)) {

            alert(
                "Invalid teacher name."
            );

            return;

        }


        // Number validation

        const presentCount =
            Number(present);

        const absentCount =
            Number(absent);


        if (
            presentCount < 0 ||
            absentCount < 0
        ) {

            alert(
                "Present and absent students cannot be negative."
            );

            return;

        }


        if (
            !Number.isInteger(
                presentCount
            ) ||
            !Number.isInteger(
                absentCount
            )
        ) {

            alert(
                "Student counts must be whole numbers."
            );

            return;

        }


        setLoading(true);


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/attendance`,
                {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        ...formData,

                        present:
                            presentCount,

                        absent:
                            absentCount

                    })

                }
            );


            const data =
                await res.json();


            if (data.success) {

                alert(
                    "Attendance added successfully!"
                );


                navigate(
                    "/admin/attendance"
                );

            } else {

                alert(
                    data.message ||
                    "Failed to add attendance."
                );

            }

        } catch (error) {

            console.error(
                "Add Attendance Error:",
                error
            );


            alert(
                "Server Error. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // CALCULATIONS
    // =====================================================

    const presentCount =
        Number(formData.present) || 0;

    const absentCount =
        Number(formData.absent) || 0;

    const totalStudents =
        presentCount +
        absentCount;

    const percentage =
        totalStudents > 0
            ? Math.round(
                (presentCount /
                    totalStudents) *
                100
            )
            : 0;


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="admin-attendance-add-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="admin-attendance-add-header">

                <div>

                    <h1>
                        Add Attendance
                    </h1>

                    <p>
                        Record attendance for a subject and class.
                    </p>

                </div>


                <button
                    className="back-attendance-btn"
                    onClick={() =>
                        navigate(
                            "/admin/attendance"
                        )
                    }
                >

                    <FaArrowLeft />

                    Back to Attendance

                </button>

            </div>



            {/* =================================================
                FORM CARD
            ================================================= */}

            <div className="attendance-add-card">


                {/* CARD TITLE */}

                <div className="attendance-add-title">

                    <div className="attendance-add-icon">

                        <FaCalendarCheck />

                    </div>


                    <div>

                        <h2>
                            Attendance Details
                        </h2>

                        <p>
                            Enter the attendance information below.
                        </p>

                    </div>

                </div>



                {/* =================================================
                    FORM
                ================================================= */}

                <form
                    onSubmit={handleSubmit}
                    className="attendance-add-form"
                >


                    {/* DATE */}

                    <div className="form-group">

                        <label>
                            Attendance Date
                            <span>*</span>
                        </label>

                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                        />

                    </div>



                    {/* SUBJECT */}

                    <div className="form-group">

                        <label>
                            Subject
                            <span>*</span>
                        </label>

                        <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="Enter subject name"
                        />

                    </div>



                    {/* SUBJECT CODE */}

                    <div className="form-group">

                        <label>
                            Subject Code
                        </label>

                        <input
                            type="text"
                            name="subjectCode"
                            value={formData.subjectCode}
                            onChange={handleChange}
                            placeholder="Enter subject code"
                        />

                    </div>



                    {/* COURSE */}

                    <div className="form-group">

                        <label>
                            Course
                            <span>*</span>
                        </label>

                        <input
                            type="text"
                            name="course"
                            value={formData.course}
                            onChange={handleChange}
                            placeholder="Enter course name"
                        />

                    </div>



                    {/* SEMESTER */}

                    <div className="form-group">

                        <label>
                            Semester
                            <span>*</span>
                        </label>

                        <select
                            name="semester"
                            value={formData.semester}
                            onChange={handleChange}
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



                    {/* TEACHER */}

                    <div className="form-group">

                        <label>
                            Teacher
                            <span>*</span>
                        </label>

                        <input
                            type="text"
                            name="teacher"
                            value={formData.teacher}
                            onChange={handleChange}
                            placeholder="Enter teacher name"
                        />

                    </div>



                    {/* PRESENT */}

                    <div className="form-group">

                        <label>
                            Present Students
                            <span>*</span>
                        </label>

                        <input
                            type="number"
                            name="present"
                            value={formData.present}
                            onChange={handleChange}
                            min="0"
                            step="1"
                            placeholder="0"
                        />

                    </div>



                    {/* ABSENT */}

                    <div className="form-group">

                        <label>
                            Absent Students
                            <span>*</span>
                        </label>

                        <input
                            type="number"
                            name="absent"
                            value={formData.absent}
                            onChange={handleChange}
                            min="0"
                            step="1"
                            placeholder="0"
                        />

                    </div>



                    {/* =================================================
                        SUMMARY
                    ================================================= */}

                    <div className="attendance-summary">

                        <div className="summary-item">

                            <span>
                                Total Students
                            </span>

                            <strong>
                                {totalStudents}
                            </strong>

                        </div>


                        <div className="summary-item present">

                            <span>
                                Present
                            </span>

                            <strong>
                                {presentCount}
                            </strong>

                        </div>


                        <div className="summary-item absent">

                            <span>
                                Absent
                            </span>

                            <strong>
                                {absentCount}
                            </strong>

                        </div>


                        <div className="summary-item percentage">

                            <span>
                                Attendance
                            </span>

                            <strong>
                                {percentage}%
                            </strong>

                        </div>

                    </div>



                    {/* =================================================
                        BUTTONS
                    ================================================= */}

                    <div className="attendance-form-actions">

                        <button
                            type="button"
                            className="attendance-cancel-btn"
                            onClick={() =>
                                navigate(
                                    "/admin/attendance"
                                )
                            }
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            className="attendance-save-btn"
                            disabled={loading}
                        >

                            <FaSave />

                            {loading
                                ? "Saving..."
                                : "Save Attendance"}

                        </button>

                    </div>


                </form>

            </div>

        </div>

    );

}