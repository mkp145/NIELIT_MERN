import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaGraduationCap,
    FaSearch,
    FaEye,
    FaEdit,
    FaTrash,
    FaPlus,
    FaFilter,
    FaTimes,
    FaSyncAlt
} from "react-icons/fa";
import "./AdminResults.css";

export default function AdminResults() {

    const navigate = useNavigate();

    // =====================================================
    // STATES
    // =====================================================

    const [results, setResults] = useState([]);

    const [search, setSearch] = useState("");

    const [courseFilter, setCourseFilter] =
        useState("");

    const [semesterFilter, setSemesterFilter] =
        useState("");

    const [statusFilter, setStatusFilter] =
        useState("");

    const [loading, setLoading] =
        useState(true);

    const [showFilters, setShowFilters] =
        useState(false);


    // =====================================================
    // LOAD RESULTS
    // =====================================================

    const loadResults = async () => {

        setLoading(true);

        try {

            const response = await fetch(
                `${process.env.REACT_APP_API_URL}/api/results`
            );

            const data =
                await response.json();

            if (data.success) {

                setResults(
                    data.results || []
                );

            } else {

                console.log(
                    data.message ||
                    "Failed to load results."
                );

                setResults([]);

            }

        } catch (error) {

            console.error(
                "Results Error:",
                error
            );

            setResults([]);

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadResults();

    }, []);


    // =====================================================
    // GET PERCENTAGE
    // =====================================================

    const getPercentage = (item) => {

        if (
            item.percentage !== undefined &&
            item.percentage !== null &&
            item.percentage !== ""
        ) {

            return Number(
                item.percentage
            );

        }

        const obtained =
            Number(
                item.marksObtained
            ) || 0;

        const maximum =
            Number(
                item.maxMarks
            ) || 0;

        if (!maximum) {
            return 0;
        }

        return (
            obtained / maximum
        ) * 100;

    };


    // =====================================================
    // GET STATUS
    // =====================================================

    const getStatus = (item) => {

        if (item.status) {

            return String(
                item.status
            ).toLowerCase();

        }

        return getPercentage(item) >= 40
            ? "pass"
            : "fail";

    };


    // =====================================================
    // FILTER OPTIONS
    // =====================================================

    const courses = useMemo(() => {

        return [
            ...new Set(
                results
                    .map(
                        (item) =>
                            item.course
                    )
                    .filter(Boolean)
            )
        ];

    }, [results]);


    const semesters = useMemo(() => {

        return [
            ...new Set(
                results
                    .map(
                        (item) =>
                            item.semester
                    )
                    .filter(
                        (item) =>
                            item !== undefined &&
                            item !== null &&
                            item !== ""
                    )
            )
        ].sort(
            (a, b) =>
                Number(a) -
                Number(b)
        );

    }, [results]);


    // =====================================================
    // FILTER RESULTS
    // =====================================================

    const filteredResults =
        useMemo(() => {

            const searchText =
                search
                    .trim()
                    .toLowerCase();

            return results.filter(
                (item) => {

                    const searchableText = `
                        ${item.studentName || ""}
                        ${item.studentId || ""}
                        ${item.rollNo || ""}
                        ${item.subject || ""}
                        ${item.subjectCode || ""}
                        ${item.course || ""}
                        ${item.semester || ""}
                    `.toLowerCase();

                    const matchesSearch =
                        !searchText ||
                        searchableText.includes(
                            searchText
                        );

                    const matchesCourse =
                        !courseFilter ||
                        String(
                            item.course || ""
                        ) ===
                        String(
                            courseFilter
                        );

                    const matchesSemester =
                        !semesterFilter ||
                        String(
                            item.semester || ""
                        ) ===
                        String(
                            semesterFilter
                        );

                    const matchesStatus =
                        !statusFilter ||
                        getStatus(item) ===
                        statusFilter;

                    return (
                        matchesSearch &&
                        matchesCourse &&
                        matchesSemester &&
                        matchesStatus
                    );

                }
            );

        }, [
            results,
            search,
            courseFilter,
            semesterFilter,
            statusFilter
        ]);


    // =====================================================
    // CLEAR FILTERS
    // =====================================================

    const clearFilters = () => {

        setSearch("");
        setCourseFilter("");
        setSemesterFilter("");
        setStatusFilter("");

    };


    const hasFilters =
        search ||
        courseFilter ||
        semesterFilter ||
        statusFilter;


    // =====================================================
    // DELETE RESULT
    // =====================================================

    const handleDeleteResult =
        async (id) => {

            const confirmDelete =
                window.confirm(
                    "Are you sure you want to delete this result?"
                );

            if (!confirmDelete) {
                return;
            }

            try {

                const response =
                    await fetch(
                        `${process.env.REACT_APP_API_URL}/api/results/${id}`,
                        {
                            method: "DELETE"
                        }
                    );

                const data =
                    await response.json();

                if (data.success) {

                    alert(
                        "Result deleted successfully."
                    );

                    setResults(
                        (previous) =>
                            previous.filter(
                                (item) =>
                                    item._id !== id
                            )
                    );

                } else {

                    alert(
                        data.message ||
                        "Failed to delete result."
                    );

                }

            } catch (error) {

                console.error(
                    "Delete Result Error:",
                    error
                );

                alert(
                    "Server error while deleting result."
                );

            }

        };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="admin-results-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="admin-results-header">

                <div className="admin-results-heading">

                    <div className="admin-results-icon">

                        <FaGraduationCap />

                    </div>

                    <div>

                        <h1>
                            Results
                        </h1>

                        <p>
                            Manage student examination results
                        </p>

                    </div>

                </div>

                <button
                    className="add-result-btn"
                    onClick={() =>
                        navigate(
                            "/admin/results/add"
                        )
                    }
                >

                    <FaPlus />

                    Add Result

                </button>

            </div>

            <button
                type="button"
                className="results-back-dashboard"
                onClick={() => navigate("/admin/dashboard")}
            >
                ← Dashboard
            </button>
            {/* =================================================
                TOOLBAR
            ================================================= */}

            <div className="admin-results-toolbar">


                {/* SEARCH */}

                <div className="results-search">

                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Search student, subject, course..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                    {search && (

                        <button
                            className="clear-search"
                            onClick={() =>
                                setSearch("")
                            }
                        >

                            <FaTimes />

                        </button>

                    )}

                </div>


                {/* FILTER BUTTON */}

                <button
                    className={`filter-toggle-btn ${showFilters
                        ? "active"
                        : ""
                        }`}
                    onClick={() =>
                        setShowFilters(
                            !showFilters
                        )
                    }
                >

                    <FaFilter />

                    Filters

                </button>


                {/* REFRESH */}

                <button
                    className="refresh-results-btn"
                    onClick={loadResults}
                    title="Refresh"
                >

                    <FaSyncAlt />

                </button>

            </div>


            {/* =================================================
                FILTER PANEL
            ================================================= */}

            {showFilters && (

                <div className="results-filter-panel">


                    <div className="results-filter-group">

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


                    <div className="results-filter-group">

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
                                        value={semester}
                                    >
                                        Semester {semester}
                                    </option>

                                )
                            )}

                        </select>

                    </div>


                    <div className="results-filter-group">

                        <label>
                            Status
                        </label>

                        <select
                            value={
                                statusFilter
                            }
                            onChange={(e) =>
                                setStatusFilter(
                                    e.target.value
                                )
                            }
                        >

                            <option value="">
                                All Results
                            </option>

                            <option value="pass">
                                Passed
                            </option>

                            <option value="fail">
                                Failed
                            </option>

                        </select>

                    </div>


                    {hasFilters && (

                        <button
                            className="clear-filters-btn"
                            onClick={
                                clearFilters
                            }
                        >

                            <FaTimes />

                            Clear Filters

                        </button>

                    )}

                </div>

            )}


            {/* =================================================
                SUMMARY
            ================================================= */}

            <div className="results-summary">

                <div>

                    <span>
                        Total Results
                    </span>

                    <strong>
                        {results.length}
                    </strong>

                </div>


                <div>

                    <span>
                        Passed
                    </span>

                    <strong className="summary-pass">

                        {
                            results.filter(
                                (item) =>
                                    getStatus(item) ===
                                    "pass"
                            ).length
                        }

                    </strong>

                </div>


                <div>

                    <span>
                        Failed
                    </span>

                    <strong className="summary-fail">

                        {
                            results.filter(
                                (item) =>
                                    getStatus(item) ===
                                    "fail"
                            ).length
                        }

                    </strong>

                </div>

            </div>


            {/* =================================================
                TABLE
            ================================================= */}

            <div className="results-table-card">


                {loading ? (

                    <div className="results-loading">

                        <FaGraduationCap />

                        <p>
                            Loading results...
                        </p>

                    </div>

                ) : filteredResults.length === 0 ? (

                    <div className="results-empty">

                        <FaGraduationCap />

                        <h3>
                            No Results Found
                        </h3>

                        <p>
                            {results.length === 0
                                ? "No student results have been added yet."
                                : "Try changing your search or filters."}
                        </p>


                        {hasFilters && (

                            <button
                                onClick={
                                    clearFilters
                                }
                            >
                                Clear Filters
                            </button>

                        )}

                    </div>

                ) : (

                    <div className="results-table-wrapper">

                        <table className="results-table">

                            <thead>

                                <tr>

                                    <th>
                                        Student
                                    </th>

                                    <th>
                                        Course
                                    </th>

                                    <th>
                                        Semester
                                    </th>

                                    <th>
                                        Subject
                                    </th>

                                    <th>
                                        Marks
                                    </th>

                                    <th>
                                        Percentage
                                    </th>

                                    <th>
                                        Status
                                    </th>

                                    <th>
                                        Actions
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredResults.map(
                                    (item) => {

                                        const percentage =
                                            getPercentage(
                                                item
                                            );

                                        const status =
                                            getStatus(
                                                item
                                            );

                                        return (

                                            <tr
                                                key={
                                                    item._id
                                                }
                                            >


                                                {/* STUDENT */}

                                                <td>

                                                    <div className="result-student">

                                                        <div className="result-student-avatar">

                                                            <FaGraduationCap />

                                                        </div>

                                                        <div>

                                                            <strong>
                                                                {
                                                                    item.studentName ||
                                                                    "-"
                                                                }
                                                            </strong>

                                                            <small>

                                                                {
                                                                    item.studentId ||
                                                                    item.rollNo ||
                                                                    "-"
                                                                }

                                                            </small>

                                                        </div>

                                                    </div>

                                                </td>


                                                {/* COURSE */}

                                                <td>

                                                    <span className="course-text">

                                                        {
                                                            item.course ||
                                                            "-"
                                                        }

                                                    </span>

                                                </td>


                                                {/* SEMESTER */}

                                                <td>

                                                    <span className="semester-badge">

                                                        {
                                                            item.semester
                                                                ? `Sem ${item.semester}`
                                                                : "-"
                                                        }

                                                    </span>

                                                </td>


                                                {/* SUBJECT */}

                                                <td>

                                                    <div className="subject-cell">

                                                        <strong>
                                                            {
                                                                item.subject ||
                                                                "-"
                                                            }
                                                        </strong>

                                                        <small>
                                                            {
                                                                item.subjectCode ||
                                                                "-"
                                                            }
                                                        </small>

                                                    </div>

                                                </td>


                                                {/* MARKS */}

                                                <td>

                                                    <strong className="marks-value">

                                                        {
                                                            item.marksObtained ??
                                                            "-"
                                                        }

                                                        <span>
                                                            /
                                                            {
                                                                item.maxMarks ??
                                                                100
                                                            }
                                                        </span>

                                                    </strong>

                                                </td>


                                                {/* PERCENTAGE */}

                                                <td>

                                                    <div className="percentage-cell">

                                                        <div className="percentage-bar">

                                                            <span
                                                                style={{
                                                                    width: `${Math.min(
                                                                        Math.max(
                                                                            percentage,
                                                                            0
                                                                        ),
                                                                        100
                                                                    )}%`
                                                                }}
                                                            />

                                                        </div>

                                                        <strong>
                                                            {
                                                                percentage.toFixed(
                                                                    1
                                                                )
                                                            }%
                                                        </strong>

                                                    </div>

                                                </td>


                                                {/* STATUS */}

                                                <td>

                                                    <span
                                                        className={`result-status ${status}`}
                                                    >

                                                        {status ===
                                                            "pass"
                                                            ? "Passed"
                                                            : "Failed"}

                                                    </span>

                                                </td>


                                                {/* ACTIONS */}

                                                <td>

                                                    <div className="result-actions">


                                                        <button
                                                            className="result-action-view"
                                                            title="View Result"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/admin/results/${item._id}`
                                                                )
                                                            }
                                                        >

                                                            <FaEye />

                                                        </button>


                                                        <button
                                                            className="result-action-edit"
                                                            title="Edit Result"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/admin/results/edit/${item._id}`
                                                                )
                                                            }
                                                        >

                                                            <FaEdit />

                                                        </button>


                                                        <button
                                                            className="result-action-delete"
                                                            title="Delete Result"
                                                            onClick={() =>
                                                                handleDeleteResult(
                                                                    item._id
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