import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";

import {
    FaSearch,
    FaEye,
    FaEdit,
    FaTrash,
    FaUserTie
} from "react-icons/fa";

import "./AdminTeachers.css";

export default function AdminTeachers() {

    const navigate = useNavigate();

    const [open, setOpen] = useState(false);

    const [teachers, setTeachers] = useState([]);

    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);


    // =====================================
    // CHECK ADMIN
    // =====================================

    useEffect(() => {

        const token =
            localStorage.getItem("Token");

        const role =
            localStorage.getItem("role");

        if (!token || role !== "admin") {

            navigate("/login");

        }

    }, [navigate]);


    // =====================================
    // LOAD TEACHERS
    // =====================================

    const loadTeachers = async () => {

        try {

            setLoading(true);

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/admin/teachers` 
            );

            const data = await res.json();

            if (data.success) {

                setTeachers(data.teachers);

            } else {

                alert(
                    data.message ||
                    "Failed to load teachers"
                );

            }

        } catch (err) {

            console.error(
                "Load Teachers Error:",
                err
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadTeachers();

    }, []);


    // =====================================
    // DELETE TEACHER
    // =====================================

    const handleDelete = async (id, name) => {

        const confirmDelete =
            window.confirm(
                `Are you sure you want to delete ${name}?`
            );

        if (!confirmDelete) return;


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/admin/teachers/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await res.json();


            if (data.success) {

                alert(
                    "Teacher deleted successfully."
                );

                setTeachers((prev) =>
                    prev.filter(
                        (teacher) =>
                            teacher._id !== id
                    )
                );

            } else {

                alert(
                    data.message ||
                    "Failed to delete teacher."
                );

            }

        } catch (err) {

            console.error(
                "Delete Teacher Error:",
                err
            );

            alert("Server Error");

        }

    };


    // =====================================
    // SEARCH
    // =====================================

    const filteredTeachers =
        teachers.filter((teacher) => {

            const value =
                search.toLowerCase();

            return (

                teacher.fullName
                    ?.toLowerCase()
                    .includes(value)

                ||

                teacher.employeeId
                    ?.toLowerCase()
                    .includes(value)

                ||

                teacher.department
                    ?.toLowerCase()
                    .includes(value)

                ||

                teacher.designation
                    ?.toLowerCase()
                    .includes(value)

                ||

                teacher.email
                    ?.toLowerCase()
                    .includes(value)

            );

        });


    return (

        <div
            className={`dashboard-container ${
                open ? "sidebar-open" : ""
            }`}
        >

            {/* =====================================
                SIDEBAR
            ===================================== */}

            <Sidebar
                open={open}
                setOpen={setOpen}
            />


            {/* =====================================
                CONTENT
            ===================================== */}

            <div className="dashboard-content">

                <Topbar
                    title="Teachers"
                />


                {/* =====================================
                    TOOLBAR
                ===================================== */}

                <div className="teachers-toolbar">


                    <div className="teacher-search">

                        <FaSearch />

                        <input
                            type="text"
                            placeholder="Search teachers..."
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                        />

                    </div>


                    <div className="teacher-count">

                        <span>
                            Total Teachers:
                        </span>

                        <strong>
                            {filteredTeachers.length}
                        </strong>

                    </div>

                </div>


                {/* =====================================
                    TABLE
                ===================================== */}

                <div className="teachers-table-card">

                    <div className="table-wrapper">

                        <table>

                            <thead>

                                <tr>

                                    <th>
                                        Teacher
                                    </th>

                                    <th>
                                        Employee ID
                                    </th>

                                    <th>
                                        Department
                                    </th>

                                    <th>
                                        Designation
                                    </th>

                                    <th>
                                        Email
                                    </th>

                                    <th>
                                        Phone
                                    </th>

                                    <th>
                                        Actions
                                    </th>

                                </tr>

                            </thead>


                            <tbody>


                                {loading ? (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            className="teacher-empty"
                                        >

                                            Loading teachers...

                                        </td>

                                    </tr>

                                ) : filteredTeachers.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            className="teacher-empty"
                                        >

                                            <FaUserTie />

                                            <div>
                                                No teachers found.
                                            </div>

                                        </td>

                                    </tr>

                                ) : (

                                    filteredTeachers.map(
                                        (teacher) => (

                                            <tr
                                                key={
                                                    teacher._id
                                                }
                                            >


                                                {/* TEACHER */}

                                                <td>

                                                    <div className="teacher-name-cell">

                                                        {teacher.profileImage ? (

                                                            <img
                                                                src={
                                                                    teacher.profileImage
                                                                }
                                                                alt={
                                                                    teacher.fullName
                                                                }
                                                            />

                                                        ) : (

                                                            <div className="teacher-avatar">

                                                                <FaUserTie />

                                                            </div>

                                                        )}


                                                        <div>

                                                            <strong>
                                                                {
                                                                    teacher.fullName
                                                                }
                                                            </strong>

                                                            <small>
                                                                {
                                                                    teacher.email ||
                                                                    "-"
                                                                }
                                                            </small>

                                                        </div>

                                                    </div>

                                                </td>


                                                {/* EMPLOYEE ID */}

                                                <td>

                                                    {
                                                        teacher.employeeId ||
                                                        "-"
                                                    }

                                                </td>


                                                {/* DEPARTMENT */}

                                                <td>

                                                    {
                                                        teacher.department ||
                                                        "-"
                                                    }

                                                </td>


                                                {/* DESIGNATION */}

                                                <td>

                                                    {
                                                        teacher.designation ||
                                                        "-"
                                                    }

                                                </td>


                                                {/* EMAIL */}

                                                <td>

                                                    {
                                                        teacher.email ||
                                                        "-"
                                                    }

                                                </td>


                                                {/* PHONE */}

                                                <td>

                                                    {
                                                        teacher.phone ||
                                                        "-"
                                                    }

                                                </td>


                                                {/* ACTIONS */}

                                                <td>

                                                    <div className="teacher-actions">


                                                        {/* VIEW */}

                                                        <button
                                                            className="view-btn"
                                                            title="View Teacher"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/admin/teachers/${teacher.userId}`
                                                                )
                                                            }
                                                        >

                                                            <FaEye />

                                                        </button>


                                                        {/* EDIT */}

                                                        <button
                                                            className="edit-btn"
                                                            title="Edit Teacher"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/admin/teachers/${teacher.userId}/edit`
                                                                )
                                                            }
                                                        >

                                                            <FaEdit />

                                                        </button>


                                                        {/* DELETE */}

                                                        <button
                                                            className="delete-btn"
                                                            title="Delete Teacher"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    teacher._id,
                                                                    teacher.fullName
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

        </div>

    );

}