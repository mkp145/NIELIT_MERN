import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    FaBook,
    FaPlus,
    FaSearch,
    FaEye,
    FaEdit,
    FaTrash,
    FaFilter,
    FaSyncAlt
} from "react-icons/fa";

import "./AdminSubjects.css";

export default function AdminSubjects() {

    const navigate = useNavigate();

    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [courseFilter, setCourseFilter] = useState("");
    const [semesterFilter, setSemesterFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    // =====================================================
    // LOAD SUBJECTS
    // =====================================================

    const loadSubjects = async () => {

        setLoading(true);

        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/subjects`
            );

            const data = await res.json();

            if (data.success) {

                setSubjects(
                    data.subjects || []
                );

            } else {

                alert(
                    data.message ||
                    "Failed to load subjects."
                );

            }

        } catch (err) {

            console.error(
                "Load Subjects Error:",
                err
            );

            alert(
                "Server Error. Unable to load subjects."
            );

        } finally {

            setLoading(false);

        }
    };


    // =====================================================
    // LOAD ON PAGE OPEN
    // =====================================================

    useEffect(() => {

        loadSubjects();

    }, []);


    // =====================================================
    // DELETE SUBJECT
    // =====================================================

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this subject?"
            );

        if (!confirmDelete) {
            return;
        }


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/subjects/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await res.json();


            if (data.success) {

                alert(
                    "Subject deleted successfully."
                );

                setSubjects((prev) =>
                    prev.filter(
                        (subject) =>
                            subject._id !== id
                    )
                );

            } else {

                alert(
                    data.message ||
                    "Failed to delete subject."
                );

            }

        } catch (err) {

            console.error(
                "Delete Subject Error:",
                err
            );

            alert(
                "Server Error. Unable to delete subject."
            );

        }

    };


    // =====================================================
    // FILTER SUBJECTS
    // =====================================================

    const filteredSubjects =
        subjects.filter((subject) => {

            const searchText =
                search
                    .toLowerCase()
                    .trim();


            const matchesSearch =
                !searchText ||
                subject.subjectCode
                    ?.toLowerCase()
                    .includes(searchText) ||
                subject.subjectName
                    ?.toLowerCase()
                    .includes(searchText) ||
                subject.course
                    ?.toLowerCase()
                    .includes(searchText) ||
                subject.department
                    ?.toLowerCase()
                    .includes(searchText);


            const matchesCourse =
                !courseFilter ||
                subject.course === courseFilter;


            const matchesSemester =
                !semesterFilter ||
                String(subject.semester) ===
                String(semesterFilter);


            const matchesStatus =
                !statusFilter ||
                subject.status === statusFilter;


            return (
                matchesSearch &&
                matchesCourse &&
                matchesSemester &&
                matchesStatus
            );

        });


    // =====================================================
    // UNIQUE COURSES
    // =====================================================

    const courses = [
        ...new Set(
            subjects
                .map(
                    (subject) =>
                        subject.course
                )
                .filter(Boolean)
        )
    ];


    // =====================================================
    // RESET FILTERS
    // =====================================================

    const resetFilters = () => {

        setSearch("");
        setCourseFilter("");
        setSemesterFilter("");
        setStatusFilter("");

    };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="admin-subjects">

            {/* Back Button */}
            <div className="back-subject-wrapper">
                <button
                    className="back-subject-btn"
                    onClick={() => navigate("/admin/dashboard")}
                >
                    <span className="back-arrow">←</span>
                    Dashboard
                </button>
            </div>

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="admin-subjects-header">

                <div>

                    <h1>
                        <FaBook />
                        Subjects
                    </h1>

                    <p>
                        Manage academic subjects
                        offered by the institution.
                    </p>

                </div>


                <Link
                    to="/admin/subjects/add"
                    className="add-subject-btn"
                >
                    <FaPlus />
                    Add Subject
                </Link>

            </div>


            {/* =================================================
                STAT
            ================================================= */}

            <div className="subject-stat-card">

                <div className="subject-stat-icon">
                    <FaBook />
                </div>

                <div>

                    <span>
                        Total Subjects
                    </span>

                    <strong>
                        {subjects.length}
                    </strong>

                </div>

            </div>


            {/* =================================================
                FILTER BAR
            ================================================= */}

            <div className="subject-filter-card">


                {/* SEARCH */}

                <div className="subject-search">

                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Search by code, name, course..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>


                {/* COURSE */}

                <select
                    value={courseFilter}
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


                {/* SEMESTER */}

                <select
                    value={semesterFilter}
                    onChange={(e) =>
                        setSemesterFilter(
                            e.target.value
                        )
                    }
                >

                    <option value="">
                        All Semesters
                    </option>

                    {[1, 2, 3, 4, 5, 6, 7, 8].map(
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


                {/* STATUS */}

                <select
                    value={statusFilter}
                    onChange={(e) =>
                        setStatusFilter(
                            e.target.value
                        )
                    }
                >

                    <option value="">
                        All Status
                    </option>

                    <option value="active">
                        Active
                    </option>

                    <option value="inactive">
                        Inactive
                    </option>

                </select>


                {/* RESET */}

                <button
                    className="subject-reset-btn"
                    onClick={resetFilters}
                    title="Reset filters"
                >
                    <FaSyncAlt />
                </button>

            </div>


            {/* =================================================
                RESULTS INFO
            ================================================= */}

            <div className="subject-results-info">

                <span>
                    <FaFilter />
                    Showing{" "}
                    <strong>
                        {filteredSubjects.length}
                    </strong>{" "}
                    of{" "}
                    <strong>
                        {subjects.length}
                    </strong>{" "}
                    subjects
                </span>

            </div>


            {/* =================================================
                TABLE
            ================================================= */}

            <div className="subject-table-card">

                <div className="subject-table-wrapper">

                    <table className="subject-table">

                        <thead>

                            <tr>

                                <th>
                                    Subject Code
                                </th>

                                <th>
                                    Subject
                                </th>

                                <th>
                                    Course
                                </th>

                                <th>
                                    Department
                                </th>

                                <th>
                                    Semester
                                </th>

                                <th>
                                    Credits
                                </th>

                                <th>
                                    Type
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

                            {/* LOADING */}

                            {loading && (

                                <tr>

                                    <td
                                        colSpan="9"
                                        className="subject-loading"
                                    >
                                        Loading subjects...
                                    </td>

                                </tr>

                            )}


                            {/* EMPTY */}

                            {!loading &&
                                filteredSubjects.length === 0 && (

                                    <tr>

                                        <td
                                            colSpan="9"
                                            className="subject-empty"
                                        >

                                            <FaBook />

                                            <strong>
                                                No subjects found
                                            </strong>

                                            <span>
                                                Try changing
                                                your search
                                                or filters.
                                            </span>

                                        </td>

                                    </tr>

                                )}


                            {/* DATA */}

                            {!loading &&
                                filteredSubjects.map(
                                    (subject) => (

                                        <tr
                                            key={
                                                subject._id
                                            }
                                        >

                                            {/* CODE */}

                                            <td>

                                                <span className="subject-code">
                                                    {
                                                        subject.subjectCode
                                                    }
                                                </span>

                                            </td>


                                            {/* NAME */}

                                            <td>

                                                <div className="subject-name-cell">

                                                    <strong>
                                                        {
                                                            subject.subjectName
                                                        }
                                                    </strong>

                                                    {subject.description && (

                                                        <small>
                                                            {
                                                                subject.description
                                                                    .length >
                                                                    55
                                                                    ? subject.description.substring(
                                                                        0,
                                                                        55
                                                                    ) + "..."
                                                                    : subject.description
                                                            }
                                                        </small>

                                                    )}

                                                </div>

                                            </td>


                                            {/* COURSE */}

                                            <td>
                                                {
                                                    subject.course ||
                                                    "-"
                                                }
                                            </td>


                                            {/* DEPARTMENT */}

                                            <td>
                                                {
                                                    subject.department ||
                                                    "-"
                                                }
                                            </td>


                                            {/* SEMESTER */}

                                            <td>

                                                <span className="subject-semester">
                                                    Semester{" "}
                                                    {
                                                        subject.semester
                                                    }
                                                </span>

                                            </td>


                                            {/* CREDITS */}

                                            <td>

                                                <strong className="subject-credits">
                                                    {
                                                        subject.credits ??
                                                        0
                                                    }
                                                </strong>

                                            </td>


                                            {/* TYPE */}

                                            <td>

                                                <span className="subject-type">
                                                    {
                                                        subject.subjectType ||
                                                        "Theory"
                                                    }
                                                </span>

                                            </td>


                                            {/* STATUS */}

                                            <td>

                                                <span
                                                    className={`subject-status ${subject.status ===
                                                        "active"
                                                        ? "active"
                                                        : "inactive"
                                                        }`}
                                                >

                                                    {
                                                        subject.status ===
                                                            "active"
                                                            ? "Active"
                                                            : "Inactive"
                                                    }

                                                </span>

                                            </td>


                                            {/* ACTIONS */}

                                            <td>

                                                <div className="subject-actions">


                                                    {/* VIEW */}

                                                    <button
                                                        className="subject-view-btn"
                                                        title="View Subject"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/subjects/${subject._id}`
                                                            )
                                                        }
                                                    >

                                                        <FaEye />

                                                    </button>


                                                    {/* EDIT */}

                                                    <button
                                                        className="subject-edit-btn"
                                                        title="Edit Subject"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/subjects/edit/${subject._id}`
                                                            )
                                                        }
                                                    >

                                                        <FaEdit />

                                                    </button>


                                                    {/* DELETE */}

                                                    <button
                                                        className="subject-delete-btn"
                                                        title="Delete Subject"
                                                        onClick={() =>
                                                            handleDelete(
                                                                subject._id
                                                            )
                                                        }
                                                    >

                                                        <FaTrash />

                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    )
                                )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}