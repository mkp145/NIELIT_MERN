import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaCalendarCheck,
    FaSearch,
    FaEye,
    FaEdit,
    FaPlus,
    FaFilter,
    FaRedo,
    FaTrash
} from "react-icons/fa";

import "./AdminAttendance.css";


// =====================================================
// HELPER FUNCTIONS
// =====================================================

const getPercentage = (item) => {

    const total =
        Number(item.totalStudents) || 0;

    const present =
        Number(item.present) || 0;

    if (!total) {
        return 0;
    }

    return Math.round(
        (present / total) * 100
    );
};


const getStatus = (percentage) => {

    if (percentage >= 75) {
        return "good";
    }

    if (percentage >= 50) {
        return "warning";
    }

    return "danger";
};


const formatDate = (date) => {

    if (!date) {
        return "-";
    }

    const formatted =
        new Date(date);

    if (
        Number.isNaN(
            formatted.getTime()
        )
    ) {
        return "-";
    }

    return formatted.toLocaleDateString(
        "en-IN"
    );
};


// =====================================================
// COMPONENT
// =====================================================

export default function AdminAttendance() {

    const navigate = useNavigate();


    // =================================================
    // STATES
    // =================================================

    const [attendance, setAttendance] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [loading, setLoading] =
        useState(true);

    const [courseFilter, setCourseFilter] =
        useState("");

    const [semesterFilter, setSemesterFilter] =
        useState("");

    const [dateFilter, setDateFilter] =
        useState("");

    const [percentageFilter, setPercentageFilter] =
        useState("");


    // =================================================
    // LOAD ATTENDANCE
    // =================================================

    useEffect(() => {

        const loadAttendance =
            async () => {

                try {

                    const res =
                        await fetch(
                            `${process.env.REACT_APP_API_URL}/api/attendance`
                        );


                    const data =
                        await res.json();


                    console.log(
                        "Attendance:",
                        data
                    );


                    if (data.success) {

                        setAttendance(
                            data.attendance ||
                            []
                        );

                    } else {

                        console.log(
                            data.message ||
                            "Failed to load attendance."
                        );

                    }

                } catch (error) {

                    console.error(
                        "Attendance Error:",
                        error
                    );

                } finally {

                    setLoading(false);

                }

            };


        loadAttendance();

    }, []);


    // =================================================
    // COURSE OPTIONS
    // =================================================

    const courses = useMemo(() => {

        return [
            ...new Set(
                attendance
                    .map(
                        (item) =>
                            item.course
                    )
                    .filter(Boolean)
            )
        ];

    }, [attendance]);


    // =================================================
    // SEMESTER OPTIONS
    // =================================================

    const semesters = useMemo(() => {

        return [
            ...new Set(
                attendance
                    .map(
                        (item) =>
                            item.semester
                    )
                    .filter(
                        (item) =>
                            item !==
                                undefined &&
                            item !==
                                null &&
                            item !== ""
                    )
            )
        ];

    }, [attendance]);


    // =================================================
    // FILTER ATTENDANCE
    // =================================================

    const filteredAttendance =
        useMemo(() => {

            return attendance.filter(
                (item) => {

                    // -------------------------------
                    // SEARCH
                    // -------------------------------

                    const text = `
                        ${item.subject || ""}
                        ${item.subjectCode || ""}
                        ${item.course || ""}
                        ${item.semester || ""}
                        ${item.teacher || ""}
                    `.toLowerCase();


                    const matchesSearch =
                        text.includes(
                            search
                                .trim()
                                .toLowerCase()
                        );


                    // -------------------------------
                    // COURSE
                    // -------------------------------

                    const matchesCourse =
                        !courseFilter ||
                        item.course ===
                            courseFilter;


                    // -------------------------------
                    // SEMESTER
                    // -------------------------------

                    const matchesSemester =
                        !semesterFilter ||
                        String(
                            item.semester
                        ) ===
                            String(
                                semesterFilter
                            );


                    // -------------------------------
                    // DATE
                    // -------------------------------

                    let matchesDate =
                        true;


                    if (
                        dateFilter &&
                        item.date
                    ) {

                        const itemDate =
                            new Date(
                                item.date
                            )
                                .toISOString()
                                .split("T")[0];


                        matchesDate =
                            itemDate ===
                            dateFilter;

                    }


                    // -------------------------------
                    // PERCENTAGE
                    // -------------------------------

                    const percentage =
                        getPercentage(
                            item
                        );


                    let matchesPercentage =
                        true;


                    if (
                        percentageFilter ===
                        "above90"
                    ) {

                        matchesPercentage =
                            percentage >= 90;

                    }

                    else if (
                        percentageFilter ===
                        "75to89"
                    ) {

                        matchesPercentage =
                            percentage >= 75 &&
                            percentage < 90;

                    }

                    else if (
                        percentageFilter ===
                        "60to74"
                    ) {

                        matchesPercentage =
                            percentage >= 60 &&
                            percentage < 75;

                    }

                    else if (
                        percentageFilter ===
                        "below60"
                    ) {

                        matchesPercentage =
                            percentage < 60;

                    }


                    // -------------------------------
                    // FINAL RESULT
                    // -------------------------------

                    return (
                        matchesSearch &&
                        matchesCourse &&
                        matchesSemester &&
                        matchesDate &&
                        matchesPercentage
                    );

                }
            );

        }, [
            attendance,
            search,
            courseFilter,
            semesterFilter,
            dateFilter,
            percentageFilter
        ]);


    // =================================================
    // RESET FILTERS
    // =================================================

    const resetFilters = () => {

        setSearch("");

        setCourseFilter("");

        setSemesterFilter("");

        setDateFilter("");

        setPercentageFilter("");

    };


    // =================================================
    // DELETE ATTENDANCE
    // =================================================

    const handleDelete =
        async (id) => {

            if (!id) {

                alert(
                    "Attendance ID not found."
                );

                return;

            }


            const confirmDelete =
                window.confirm(
                    "Are you sure you want to delete this attendance record?"
                );


            if (!confirmDelete) {
                return;
            }


            try {

                const res =
                    await fetch(
                        `${process.env.REACT_APP_API_URL}/api/attendance/${id}`,
                        {
                            method: "DELETE"
                        }
                    );


                const data =
                    await res.json();


                if (data.success) {

                    setAttendance(
                        (prev) =>
                            prev.filter(
                                (item) =>
                                    item._id !==
                                        id &&
                                    item.id !==
                                        id
                            )
                    );


                    alert(
                        "Attendance deleted successfully!"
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


    // =================================================
    // LOADING
    // =================================================

    if (loading) {

        return (

            <div className="admin-attendance-loading">

                <FaCalendarCheck />

                <h2>
                    Loading Attendance...
                </h2>

            </div>

        );

    }


    // =================================================
    // MAIN
    // =================================================

    return (

        <div className="admin-attendance-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="admin-attendance-header">

                <div>

                    <h1>
                        Attendance Management
                    </h1>

                    <p>
                        Monitor and manage student attendance records.
                    </p>

                </div>


                <button
                    className="admin-attendance-add-btn"
                    onClick={() =>
                        navigate(
                            "/admin/attendance/add"
                        )
                    }
                >

                    <FaPlus />

                    Add Attendance

                </button>

            </div>


            {/* =================================================
                FILTER CARD
            ================================================= */}

            <div className="attendance-filter-card">


                <div className="attendance-filter-title">

                    <div>

                        <FaFilter />

                        <span>
                            Attendance Filters
                        </span>

                    </div>


                    <button
                        className="attendance-reset-btn"
                        onClick={
                            resetFilters
                        }
                    >

                        <FaRedo />

                        Reset

                    </button>

                </div>


                <div className="attendance-filter-grid">


                    {/* SEARCH */}

                    <div className="attendance-filter-group">

                        <label>
                            Search
                        </label>


                        <div className="attendance-search-box">

                            <FaSearch />


                            <input
                                type="text"
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                                placeholder="Subject, code, course, teacher..."
                            />

                        </div>

                    </div>


                    {/* COURSE */}

                    <div className="attendance-filter-group">

                        <label>
                            Course
                        </label>


                        <select
                            value={
                                courseFilter
                            }
                            onChange={(e) =>
                                setCourseFilter(
                                    e.target.value
                                )
                            }
                        >

                            <option value="">
                                All Courses
                            </option>


                            {courses.map(
                                (course) => (

                                    <option
                                        key={course}
                                        value={course}
                                    >

                                        {course}

                                    </option>

                                )
                            )}

                        </select>

                    </div>


                    {/* SEMESTER */}

                    <div className="attendance-filter-group">

                        <label>
                            Semester
                        </label>


                        <select
                            value={
                                semesterFilter
                            }
                            onChange={(e) =>
                                setSemesterFilter(
                                    e.target.value
                                )
                            }
                        >

                            <option value="">
                                All Semesters
                            </option>


                            {semesters.map(
                                (semester) => (

                                    <option
                                        key={semester}
                                        value={
                                            semester
                                        }
                                    >

                                        Semester{" "}
                                        {semester}

                                    </option>

                                )
                            )}

                        </select>

                    </div>


                    {/* DATE */}

                    <div className="attendance-filter-group">

                        <label>
                            Date
                        </label>


                        <input
                            type="date"
                            value={
                                dateFilter
                            }
                            onChange={(e) =>
                                setDateFilter(
                                    e.target.value
                                )
                            }
                        />

                    </div>


                    {/* PERCENTAGE */}

                    <div className="attendance-filter-group">

                        <label>
                            Attendance
                        </label>


                        <select
                            value={
                                percentageFilter
                            }
                            onChange={(e) =>
                                setPercentageFilter(
                                    e.target.value
                                )
                            }
                        >

                            <option value="">
                                All Percentages
                            </option>

                            <option value="above90">
                                90% and above
                            </option>

                            <option value="75to89">
                                75% - 89%
                            </option>

                            <option value="60to74">
                                60% - 74%
                            </option>

                            <option value="below60">
                                Below 60%
                            </option>

                        </select>

                    </div>

                </div>


                {/* RESULT COUNT */}

                <div className="attendance-filter-result">

                    Showing{" "}

                    <strong>
                        {
                            filteredAttendance.length
                        }
                    </strong>

                    {" "}of{" "}

                    <strong>
                        {
                            attendance.length
                        }
                    </strong>

                    {" "}attendance records

                </div>

            </div>


            {/* =================================================
                CHART
            ================================================= */}

            <div className="attendance-chart-card">


                <div className="attendance-section-heading">

                    <div>

                        <h2>
                            Attendance Overview
                        </h2>

                        <p>
                            Attendance percentage for the filtered records.
                        </p>

                    </div>

                </div>


                {filteredAttendance.length ===
                0 ? (

                    <div className="attendance-no-chart">

                        No attendance data available.

                    </div>

                ) : (

                    <div className="attendance-chart">

                        {filteredAttendance
                            .slice(0, 8)
                            .map(
                                (
                                    item,
                                    index
                                ) => {

                                    const percentage =
                                        getPercentage(
                                            item
                                        );


                                    const status =
                                        getStatus(
                                            percentage
                                        );


                                    return (

                                        <div
                                            className="attendance-chart-column"
                                            key={
                                                item._id ||
                                                item.id ||
                                                index
                                            }
                                        >

                                            <div className="attendance-chart-value">

                                                {
                                                    percentage
                                                }%

                                            </div>


                                            <div className="attendance-chart-bar-wrapper">

                                                <div
                                                    className={
                                                        `attendance-chart-bar ${status}`
                                                    }
                                                    style={{
                                                        height:
                                                            `${Math.max(
                                                                percentage,
                                                                5
                                                            )}%`
                                                    }}
                                                />

                                            </div>


                                            <div className="attendance-chart-label">

                                                {
                                                    item.subject ||
                                                    "Subject"
                                                }

                                            </div>

                                        </div>

                                    );

                                }
                            )}

                    </div>

                )}

            </div>


            {/* =================================================
                TABLE
            ================================================= */}

            <div className="attendance-table-card">


                <div className="attendance-section-heading">

                    <div>

                        <h2>
                            Attendance Records
                        </h2>

                        <p>
                            View, edit and manage attendance records.
                        </p>

                    </div>

                </div>


                {filteredAttendance.length ===
                0 ? (

                    <div className="attendance-empty">

                        <FaCalendarCheck />

                        <h3>
                            No Attendance Records Found
                        </h3>

                        <p>
                            Try changing your search or filters.
                        </p>


                        <button
                            onClick={
                                resetFilters
                            }
                        >

                            Reset Filters

                        </button>

                    </div>

                ) : (

                    <div className="attendance-table-wrapper">


                        <table className="attendance-table">


                            <thead>

                                <tr>

                                    <th>
                                        Date
                                    </th>

                                    <th>
                                        Subject
                                    </th>

                                    <th>
                                        Code
                                    </th>

                                    <th>
                                        Course
                                    </th>

                                    <th>
                                        Semester
                                    </th>

                                    <th>
                                        Teacher
                                    </th>

                                    <th>
                                        Present
                                    </th>

                                    <th>
                                        Total
                                    </th>

                                    <th>
                                        Attendance
                                    </th>

                                    <th>
                                        Actions
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredAttendance.map(
                                    (
                                        item,
                                        index
                                    ) => {

                                        const id =
                                            item._id ||
                                            item.id;


                                        const percentage =
                                            getPercentage(
                                                item
                                            );


                                        const status =
                                            getStatus(
                                                percentage
                                            );


                                        return (

                                            <tr
                                                key={
                                                    id ||
                                                    index
                                                }
                                            >


                                                {/* DATE */}

                                                <td>

                                                    {
                                                        formatDate(
                                                            item.date
                                                        )
                                                    }

                                                </td>


                                                {/* SUBJECT */}

                                                <td>

                                                    <strong>

                                                        {
                                                            item.subject ||
                                                            "-"
                                                        }

                                                    </strong>

                                                </td>


                                                {/* CODE */}

                                                <td>

                                                    {
                                                        item.subjectCode ||
                                                        "-"
                                                    }

                                                </td>


                                                {/* COURSE */}

                                                <td>

                                                    {
                                                        item.course ||
                                                        "-"
                                                    }

                                                </td>


                                                {/* SEMESTER */}

                                                <td>

                                                    {
                                                        item.semester ||
                                                        "-"
                                                    }

                                                </td>


                                                {/* TEACHER */}

                                                <td>

                                                    {
                                                        item.teacher ||
                                                        "-"
                                                    }

                                                </td>


                                                {/* PRESENT */}

                                                <td className="present-cell">

                                                    {
                                                        item.present ??
                                                        0
                                                    }

                                                </td>


                                                {/* TOTAL */}

                                                <td>

                                                    {
                                                        item.totalStudents ??
                                                        0
                                                    }

                                                </td>


                                                {/* PERCENTAGE */}

                                                <td>

                                                    <span
                                                        className={
                                                            `attendance-percentage ${status}`
                                                        }
                                                    >

                                                        {
                                                            percentage
                                                        }%

                                                    </span>

                                                </td>


                                                {/* ACTIONS */}

                                                <td>

                                                    <div className="attendance-actions">


                                                        {/* VIEW */}

                                                        <button
                                                            className="attendance-view-action"
                                                            title="View Attendance"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/admin/attendance/${id}`
                                                                )
                                                            }
                                                        >

                                                            <FaEye />

                                                        </button>


                                                        {/* EDIT */}

                                                        <button
                                                            className="attendance-edit-action"
                                                            title="Edit Attendance"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/admin/attendance/edit/${id}`
                                                                )
                                                            }
                                                        >

                                                            <FaEdit />

                                                        </button>


                                                        {/* DELETE */}

                                                        <button
                                                            className="attendance-delete-action"
                                                            title="Delete Attendance"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    id
                                                                )
                                                            }
                                                        >

                                                            <FaTrash />

                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        );

                                    }
                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>

    );

}