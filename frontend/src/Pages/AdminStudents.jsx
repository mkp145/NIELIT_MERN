import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";

import {
    FaSearch,
    FaEye,
    FaEdit,
    FaTrash,
    FaUserGraduate,
    FaArrowLeft
} from "react-icons/fa";

import "./AdminStudents.css";

export default function AdminStudents() {

    const navigate = useNavigate();

    const [open, setOpen] = useState(false);

    const [students, setStudents] = useState([]);

    const [search, setSearch] = useState("");

    const [department, setDepartment] = useState("all");

    const [programme, setProgramme] = useState("all");

    const [loading, setLoading] = useState(true);


    // ==========================================
    // CHECK ADMIN
    // ==========================================

    useEffect(() => {

        const token = localStorage.getItem("Token");
        const role = localStorage.getItem("role");

        if (!token || role !== "admin") {
            navigate("/login");
        }

    }, [navigate]);


    // ==========================================
    // LOAD STUDENTS
    // ==========================================

    const loadStudents = async () => {

        try {

            setLoading(true);

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/admin/students`
            );

            const data = await res.json();

            if (data.success) {

                setStudents(data.students);

            } else {

                alert(
                    data.message ||
                    "Failed to load students."
                );

            }

        } catch (err) {

            console.log(
                "Load Students Error:",
                err
            );

            alert("Unable to load students.");

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadStudents();

    }, []);


    // ==========================================
    // GET DEPARTMENTS
    // ==========================================

    const departments = [
        ...new Set(
            students
                .map(student => student.department)
                .filter(Boolean)
        )
    ];


    // ==========================================
    // GET PROGRAMMES
    // ==========================================

    const programmes = [
        ...new Set(
            students
                .map(student => student.programme)
                .filter(Boolean)
        )
    ];


    // ==========================================
    // FILTER STUDENTS
    // ==========================================

    const filteredStudents = students.filter(
        student => {

            const searchText =
                search.toLowerCase().trim();

            const matchesSearch =
                !searchText ||

                student.fullName
                    ?.toLowerCase()
                    .includes(searchText) ||

                student.rollNo
                    ?.toLowerCase()
                    .includes(searchText) ||

                student.email
                    ?.toLowerCase()
                    .includes(searchText);


            const matchesDepartment =
                department === "all" ||
                student.department === department;


            const matchesProgramme =
                programme === "all" ||
                student.programme === programme;


            return (
                matchesSearch &&
                matchesDepartment &&
                matchesProgramme
            );

        }
    );


    // ==========================================
    // DELETE STUDENT
    // ==========================================

    const deleteStudent = async (student) => {

        const confirmDelete = window.confirm(
            `Are you sure you want to delete ${student.fullName}?\n\nThis will also delete their login account.`
        );

        if (!confirmDelete) {
            return;
        }


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/admin/students/${student._id}`,
                {
                    method: "DELETE"
                }
            );


            const data = await res.json();


            if (data.success) {

                alert(
                    "Student deleted successfully."
                );

                setStudents(prev =>
                    prev.filter(
                        item =>
                            item._id !== student._id
                    )
                );

            } else {

                alert(
                    data.message ||
                    "Failed to delete student."
                );

            }

        } catch (err) {

            console.log(
                "Delete Student Error:",
                err
            );

            alert(
                "Something went wrong while deleting."
            );

        }

    };


    // ==========================================
    // VIEW STUDENT
    // ==========================================

    const viewStudent = (student) => {

        navigate(
            `/admin/students/${student.userId}`
        );

    };


    // ==========================================
    // EDIT STUDENT
    // ==========================================

    const editStudent = (student) => {

        navigate(
            `/admin/students/${student.userId}/edit`
        );

    };


    return (

        <div
            className={`dashboard-container ${open ? "sidebar-open" : ""
                }`}
        >

            <Sidebar
                open={open}
                setOpen={setOpen}
            />


            <div className="dashboard-content">

                <Topbar
                    title="Students"
                />


                {/* =================================
                    PAGE HEADER
                ================================= */}

                <div className="students-page-header">

                    <div>

                        <button
                            className="students-back-btn"
                            onClick={() =>
                                navigate(
                                    "/admin/dashboard"
                                )
                            }
                        >

                            <FaArrowLeft />

                            Dashboard

                        </button>

                    </div>


                    <div className="student-total">

                        <FaUserGraduate />

                        <div>

                            <span>
                                Total Students
                            </span>

                            <strong>
                                {students.length}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =================================
                    SEARCH + FILTERS
                ================================= */}

                <div className="student-filter-card">


                    {/* SEARCH */}

                    <div className="student-search">

                        <FaSearch />

                        <input
                            type="text"
                            placeholder="Search by name, roll number or email..."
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
                            (item, index) => (

                                <option
                                    key={index}
                                    value={item}
                                >
                                    {item}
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
                            (item, index) => (

                                <option
                                    key={index}
                                    value={item}
                                >
                                    {item}
                                </option>

                            )
                        )}

                    </select>

                </div>


                {/* =================================
                    RESULTS
                ================================= */}

                <div className="students-result-bar">

                    <span>

                        Showing{" "}

                        <strong>
                            {filteredStudents.length}
                        </strong>

                        {" "}of{" "}

                        <strong>
                            {students.length}
                        </strong>

                        {" "}students

                    </span>


                    {(search ||
                        department !== "all" ||
                        programme !== "all") && (

                            <button
                                onClick={() => {

                                    setSearch("");
                                    setDepartment("all");
                                    setProgramme("all");

                                }}
                            >
                                Clear Filters
                            </button>

                        )}

                </div>


                {/* =================================
                    TABLE
                ================================= */}

                <div className="students-table-card">

                    {loading ? (

                        <div className="students-loading">

                            <FaUserGraduate />

                            <h2>
                                Loading Students...
                            </h2>

                        </div>

                    ) : filteredStudents.length === 0 ? (

                        <div className="students-empty">

                            <FaUserGraduate />

                            <h2>
                                No Students Found
                            </h2>

                            <p>
                                Try changing your
                                search or filters.
                            </p>

                        </div>

                    ) : (

                        <div className="students-table-wrapper">

                            <table>

                                <thead>

                                    <tr>

                                        <th>
                                            #
                                        </th>

                                        <th>
                                            Student
                                        </th>

                                        <th>
                                            Roll No
                                        </th>

                                        <th>
                                            Department
                                        </th>

                                        <th>
                                            Programme
                                        </th>

                                        <th>
                                            Semester
                                        </th>

                                        <th>
                                            Email
                                        </th>

                                        <th>
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {filteredStudents.map(
                                        (student, index) => (

                                            <tr
                                                key={
                                                    student._id
                                                }
                                            >

                                                {/* NUMBER */}

                                                <td className="student-number">

                                                    {index + 1}

                                                </td>


                                                {/* STUDENT */}

                                                <td>

                                                    <div className="student-name-cell">

                                                        <div className="student-avatar">
                                                            {student.profileImage ? (
                                                                <img
                                                                    src={student.profileImage}
                                                                    alt={student.fullName}
                                                                    className="student-profile-image"
                                                                />
                                                            ) : (
                                                                student.fullName?.charAt(0).toUpperCase()
                                                            )}
                                                        </div>

                                                        <div>

                                                            <strong>
                                                                {
                                                                    student.fullName
                                                                }
                                                            </strong>

                                                            <small>
                                                                {
                                                                    student.gender ||
                                                                    "Student"
                                                                }
                                                            </small>

                                                        </div>

                                                    </div>

                                                </td>


                                                {/* ROLL */}

                                                <td>

                                                    <span className="roll-badge">

                                                        {
                                                            student.rollNo ||
                                                            "-"
                                                        }

                                                    </span>

                                                </td>


                                                {/* DEPARTMENT */}

                                                <td>

                                                    {
                                                        student.department ||
                                                        "-"
                                                    }

                                                </td>


                                                {/* PROGRAMME */}

                                                <td>

                                                    {
                                                        student.programme ||
                                                        "-"
                                                    }

                                                </td>


                                                {/* SEMESTER */}

                                                <td>

                                                    <span className="semester-badge">

                                                        {student.semester
                                                            ? `Sem ${student.semester}`
                                                            : "-"}

                                                    </span>

                                                </td>


                                                {/* EMAIL */}

                                                <td>

                                                    <span className="student-email">

                                                        {
                                                            student.email ||
                                                            "-"
                                                        }

                                                    </span>

                                                </td>


                                                {/* ACTIONS */}

                                                <td>

                                                    <div className="student-actions">


                                                        {/* VIEW */}

                                                        <button
                                                            className="student-action view"
                                                            title="View Student"
                                                            onClick={() =>
                                                                viewStudent(
                                                                    student
                                                                )
                                                            }
                                                        >

                                                            <FaEye />

                                                        </button>


                                                        {/* EDIT */}

                                                        <button
                                                            className="student-action edit"
                                                            title="Edit Student"
                                                            onClick={() =>
                                                                editStudent(
                                                                    student
                                                                )
                                                            }
                                                        >

                                                            <FaEdit />

                                                        </button>


                                                        {/* DELETE */}

                                                        <button
                                                            className="student-action delete"
                                                            title="Delete Student"
                                                            onClick={() =>
                                                                deleteStudent(
                                                                    student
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

                    )}

                </div>

            </div>

        </div>

    );

}