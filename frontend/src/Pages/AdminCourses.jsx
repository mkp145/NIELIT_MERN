import { useEffect, useState } from "react";
import {
    FaBook,
    FaSearch,
    FaEye,
    FaEdit,
    FaTrash,
    FaPlus,
    FaGraduationCap
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./AdminCourses.css";

export default function AdminCourses() {

    const navigate = useNavigate();

    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("all");
    const [programme, setProgramme] = useState("all");
    const [loading, setLoading] = useState(true);


    // =====================================================
    // LOAD COURSES
    // =====================================================

    const loadCourses = async () => {

        try {

            setLoading(true);

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/courses`
            );

            const data = await res.json();

            if (data.success) {

                setCourses(data.courses || []);

            } else {

                alert(
                    data.message ||
                    "Failed to load courses."
                );

            }

        } catch (err) {

            console.error(
                "Load Courses Error:",
                err
            );

            alert("Server Error");

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadCourses();

    }, []);


    // =====================================================
    // DELETE COURSE
    // =====================================================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this course?"
        );

        if (!confirmDelete) return;


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/courses/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await res.json();


            if (data.success) {

                alert(
                    "Course deleted successfully."
                );

                setCourses((prev) =>
                    prev.filter(
                        (course) =>
                            course._id !== id
                    )
                );

            } else {

                alert(
                    data.message ||
                    "Failed to delete course."
                );

            }

        } catch (err) {

            console.error(
                "Delete Course Error:",
                err
            );

            alert("Server Error");

        }

    };


    // =====================================================
    // FILTER COURSES
    // =====================================================

    const filteredCourses = courses.filter(
        (course) => {

            const searchText =
                search.toLowerCase();


            const matchesSearch =
                course.courseCode
                    ?.toLowerCase()
                    .includes(searchText) ||

                course.courseName
                    ?.toLowerCase()
                    .includes(searchText) ||

                course.department
                    ?.toLowerCase()
                    .includes(searchText) ||

                course.programme
                    ?.toLowerCase()
                    .includes(searchText);


            const matchesDepartment =
                department === "all" ||
                course.department === department;


            const matchesProgramme =
                programme === "all" ||
                course.programme === programme;


            return (
                matchesSearch &&
                matchesDepartment &&
                matchesProgramme
            );

        }
    );


    // =====================================================
    // UNIQUE FILTER OPTIONS
    // =====================================================

    const departments = [
        ...new Set(
            courses
                .map(
                    (course) =>
                        course.department
                )
                .filter(Boolean)
        )
    ];


    const programmes = [
        ...new Set(
            courses
                .map(
                    (course) =>
                        course.programme
                )
                .filter(Boolean)
        )
    ];


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="admin-courses-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="admin-courses-header">

                <div>

                    <button
                        className="courses-back-btn"
                        onClick={() =>
                            navigate(
                                "/admin/dashboard"
                            )
                        }
                    >
                        ← Dashboard
                    </button>


                    <h1>

                        <FaBook />

                        Course Management

                    </h1>


                    <p>
                        Manage all courses available
                        in NIELIT ERP.
                    </p>

                </div>


                {/* TOTAL COURSES */}

                <div className="courses-total-card">

                    <div className="courses-total-icon">
                        <FaGraduationCap />
                    </div>

                    <div>

                        <span>
                            Total Courses
                        </span>

                        <strong>
                            {courses.length}
                        </strong>

                    </div>

                </div>

            </div>


            {/* =================================================
                TOOLBAR
            ================================================= */}

            <div className="courses-toolbar">


                {/* SEARCH */}

                <div className="courses-search">

                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Search by course code, name or department..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>


                {/* DEPARTMENT */}

                <select
                    value={department}
                    onChange={(e) =>
                        setDepartment(
                            e.target.value
                        )
                    }
                >

                    <option value="all">
                        All Departments
                    </option>

                    {departments.map(
                        (dept) => (

                            <option
                                key={dept}
                                value={dept}
                            >
                                {dept}
                            </option>

                        )
                    )}

                </select>


                {/* PROGRAMME */}

                <select
                    value={programme}
                    onChange={(e) =>
                        setProgramme(
                            e.target.value
                        )
                    }
                >

                    <option value="all">
                        All Programmes
                    </option>

                    {programmes.map(
                        (prog) => (

                            <option
                                key={prog}
                                value={prog}
                            >
                                {prog}
                            </option>

                        )
                    )}

                </select>


                {/* ADD COURSE */}

                <button
                    className="add-course-btn"
                    onClick={() =>
                        navigate(
                            "/admin/courses/add"
                        )
                    }
                >

                    <FaPlus />

                    Add Course

                </button>

            </div>


            {/* =================================================
                RESULT COUNT
            ================================================= */}

            <div className="courses-result-count">

                Showing{" "}

                <strong>
                    {filteredCourses.length}
                </strong>

                {" "}of{" "}

                <strong>
                    {courses.length}
                </strong>

                {" "}courses

            </div>


            {/* =================================================
                TABLE
            ================================================= */}

            <div className="courses-table-card">

                <div className="courses-table-wrapper">

                    <table>

                        <thead>

                            <tr>

                                <th>
                                    #
                                </th>

                                <th>
                                    COURSE
                                </th>

                                <th>
                                    CODE
                                </th>

                                <th>
                                    DEPARTMENT
                                </th>

                                <th>
                                    PROGRAMME
                                </th>

                                <th>
                                    SEMESTER
                                </th>

                                <th>
                                    CREDITS
                                </th>

                                <th>
                                    STATUS
                                </th>

                                <th>
                                    ACTIONS
                                </th>

                            </tr>

                        </thead>


                        <tbody>


                            {loading ? (

                                <tr>

                                    <td
                                        colSpan="9"
                                        className="courses-empty"
                                    >
                                        Loading courses...
                                    </td>

                                </tr>

                            ) : filteredCourses.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="9"
                                        className="courses-empty"
                                    >

                                        <FaBook />

                                        <span>
                                            No courses found.
                                        </span>

                                    </td>

                                </tr>

                            ) : (

                                filteredCourses.map(
                                    (course, index) => (

                                        <tr
                                            key={
                                                course._id
                                            }
                                        >

                                            {/* NUMBER */}

                                            <td>
                                                {index + 1}
                                            </td>


                                            {/* COURSE */}

                                            <td>

                                                <div className="course-name-cell">

                                                    <div className="course-icon">
                                                        <FaBook />
                                                    </div>

                                                    <div>

                                                        <strong>
                                                            {
                                                                course.courseName
                                                            }
                                                        </strong>

                                                        <small>
                                                            {
                                                                course.description ||
                                                                "No description"
                                                            }
                                                        </small>

                                                    </div>

                                                </div>

                                            </td>


                                            {/* CODE */}

                                            <td>

                                                <span className="course-code">

                                                    {
                                                        course.courseCode
                                                    }

                                                </span>

                                            </td>


                                            {/* DEPARTMENT */}

                                            <td>
                                                {
                                                    course.department
                                                }
                                            </td>


                                            {/* PROGRAMME */}

                                            <td>
                                                {
                                                    course.programme
                                                }
                                            </td>


                                            {/* SEMESTER */}

                                            <td>

                                                <span className="semester-badge">

                                                    {
                                                        course.semester ||
                                                        "-"
                                                    }

                                                </span>

                                            </td>


                                            {/* CREDITS */}

                                            <td>

                                                <span className="credits-badge">

                                                    {
                                                        course.credits ??
                                                        0
                                                    }

                                                </span>

                                            </td>


                                            {/* STATUS */}

                                            <td>

                                                <span
                                                    className={
                                                        course.status ===
                                                        "active"
                                                            ? "status-badge active"
                                                            : "status-badge inactive"
                                                    }
                                                >

                                                    {
                                                        course.status ||
                                                        "active"
                                                    }

                                                </span>

                                            </td>


                                            {/* ACTIONS */}

                                            <td>

                                                <div className="course-actions">


                                                    {/* VIEW */}

                                                    <button
                                                        className="course-view-btn"
                                                        title="View Course"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/courses/${course._id}`
                                                            )
                                                        }
                                                    >
                                                        <FaEye />
                                                    </button>


                                                    {/* EDIT */}

                                                    <button
                                                        className="course-edit-btn"
                                                        title="Edit Course"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/courses/edit/${course._id}`
                                                            )
                                                        }
                                                    >
                                                        <FaEdit />
                                                    </button>


                                                    {/* DELETE */}

                                                    <button
                                                        className="course-delete-btn"
                                                        title="Delete Course"
                                                        onClick={() =>
                                                            handleDelete(
                                                                course._id
                                                            )
                                                        }
                                                    >
                                                        <FaTrash />
                                                    </button>


                                                </div>

                                            </td>

                                        </tr>

                                    )
                                )

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}