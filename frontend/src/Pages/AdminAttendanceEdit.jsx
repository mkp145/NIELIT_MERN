import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FaArrowLeft,
    FaCalendarCheck,
    FaSave
} from "react-icons/fa";

import "./AdminAttendanceEdit.css";

export default function AdminAttendanceEdit() {

    const navigate = useNavigate();
    const { attendanceId } = useParams();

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

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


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

                if (!data.success) {

                    alert(
                        data.message ||
                        "Attendance record not found."
                    );

                    navigate("/admin/attendance");
                    return;

                }

                const item =
                    data.attendance || data.data;

                if (!item) {

                    alert("Attendance record not found.");

                    navigate("/admin/attendance");
                    return;

                }


                // Convert date to YYYY-MM-DD
                let formattedDate = "";

                if (item.date) {

                    formattedDate =
                        new Date(item.date)
                            .toISOString()
                            .split("T")[0];

                }


                setFormData({

                    date: formattedDate,

                    subject:
                        item.subject || "",

                    subjectCode:
                        item.subjectCode || "",

                    course:
                        item.course || "",

                    semester:
                        item.semester !== undefined
                            ? String(item.semester)
                            : "",

                    teacher:
                        item.teacher || "",

                    present:
                        item.present !== undefined
                            ? String(item.present)
                            : "",

                    absent:
                        item.absent !== undefined
                            ? String(item.absent)
                            : ""

                });

            } catch (error) {

                console.error(
                    "Load Attendance Error:",
                    error
                );

                alert(
                    "Server Error. Please try again."
                );

                navigate("/admin/attendance");

            } finally {

                setLoading(false);

            }

        };


        if (attendanceId) {
            loadAttendance();
        }

    }, [attendanceId, navigate]);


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
    // TEXT VALIDATION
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


        if (
            formData.subjectCode &&
            !validateText(formData.subjectCode)
        ) {

            alert(
                "Invalid subject code."
            );

            return;

        }


        // Number validation

        const presentCount =
            Number(present);

        const absentCount =
            Number(absent);


        if (
            !Number.isInteger(presentCount) ||
            !Number.isInteger(absentCount)
        ) {

            alert(
                "Present and absent students must be whole numbers."
            );

            return;

        }


        if (
            presentCount < 0 ||
            absentCount < 0
        ) {

            alert(
                "Student counts cannot be negative."
            );

            return;

        }


        setSaving(true);


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/attendance/${attendanceId}`,
                {
                    method: "PUT",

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
                    "Attendance updated successfully!"
                );

                navigate(
                    `/admin/attendance/${attendanceId}`
                );

            } else {

                alert(
                    data.message ||
                    "Failed to update attendance."
                );

            }

        } catch (error) {

            console.error(
                "Update Attendance Error:",
                error
            );

            alert(
                "Server Error. Please try again."
            );

        } finally {

            setSaving(false);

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
        presentCount + absentCount;

    const percentage =
        totalStudents > 0
            ? Math.round(
                (presentCount /
                    totalStudents) *
                100
            )
            : 0;


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="admin-attendance-edit-loading">

                <FaCalendarCheck />

                <p>
                    Loading attendance...
                </p>

            </div>

        );

    }


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div className="admin-attendance-edit-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="admin-attendance-edit-header">

                <div>

                    <h1>
                        Edit Attendance
                    </h1>

                    <p>
                        Update the attendance record.
                    </p>

                </div>


                <button
                    className="back-attendance-edit-btn"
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
                CARD
            ================================================= */}

            <div className="attendance-edit-card">


                {/* TITLE */}

                <div className="attendance-edit-title">

                    <div className="attendance-edit-icon">

                        <FaCalendarCheck />

                    </div>


                    <div>

                        <h2>
                            Attendance Details
                        </h2>

                        <p>
                            Modify the information below and save your changes.
                        </p>

                    </div>

                </div>



                {/* =================================================
                    FORM
                ================================================= */}

                <form
                    className="attendance-edit-form"
                    onSubmit={handleSubmit}
                >


                    {/* DATE */}

                    <div className="edit-form-group">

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

                    <div className="edit-form-group">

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

                    <div className="edit-form-group">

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

                    <div className="edit-form-group">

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

                    <div className="edit-form-group">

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

                    <div className="edit-form-group">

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

                    <div className="edit-form-group">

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

                    <div className="edit-form-group">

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

                    <div className="attendance-edit-summary">

                        <div className="edit-summary-item">

                            <span>
                                Total Students
                            </span>

                            <strong>
                                {totalStudents}
                            </strong>

                        </div>


                        <div className="edit-summary-item present">

                            <span>
                                Present
                            </span>

                            <strong>
                                {presentCount}
                            </strong>

                        </div>


                        <div className="edit-summary-item absent">

                            <span>
                                Absent
                            </span>

                            <strong>
                                {absentCount}
                            </strong>

                        </div>


                        <div className="edit-summary-item percentage">

                            <span>
                                Attendance
                            </span>

                            <strong>
                                {percentage}%
                            </strong>

                        </div>

                    </div>



                    {/* =================================================
                        ACTIONS
                    ================================================= */}

                    <div className="attendance-edit-actions">

                        <button
                            type="button"
                            className="attendance-edit-cancel-btn"
                            onClick={() =>
                                navigate(
                                    `/admin/attendance/${attendanceId}`
                                )
                            }
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            className="attendance-edit-save-btn"
                            disabled={saving}
                        >

                            <FaSave />

                            {saving
                                ? "Saving..."
                                : "Save Changes"}

                        </button>

                    </div>


                </form>

            </div>

        </div>

    );

}