import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaSearch,
    FaPlus,
    FaEye,
    FaEdit,
    FaTrash,
    FaFilter,
    FaGraduationCap
} from "react-icons/fa";

import "./AdminSemesters.css";

export default function AdminSemesters() {

    const navigate = useNavigate();

    const [semesters, setSemesters] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);


    // =====================================================
    // LOAD SEMESTERS
    // =====================================================

    useEffect(() => {

        fetch(`${process.env.REACT_APP_API_URL}/api/semesters`)
            .then((res) => res.json())
            .then((data) => {

                console.log("Semesters:", data);

                if (Array.isArray(data)) {

                    setSemesters(data);

                } else if (data.success && Array.isArray(data.semesters)) {

                    setSemesters(data.semesters);

                } else {

                    setSemesters([]);

                }

            })
            .catch((err) => {

                console.error(
                    "Semester fetch error:",
                    err
                );

                setSemesters([]);

            })
            .finally(() => {

                setLoading(false);

            });

    }, []);


    // =====================================================
    // DELETE SEMESTER
    // =====================================================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this semester?"
        );

        if (!confirmDelete) return;


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/semesters/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await res.json();


            if (data.success) {

                setSemesters((prev) =>
                    prev.filter(
                        (semester) =>
                            semester._id !== id &&
                            semester.id !== id
                    )
                );

                alert("Semester deleted successfully.");

            } else {

                alert(
                    data.message ||
                    "Failed to delete semester."
                );

            }

        } catch (err) {

            console.error(
                "Delete semester error:",
                err
            );

            alert(
                "Server error. Please try again."
            );

        }

    };


    // =====================================================
    // SEARCH
    // =====================================================

    const filteredSemesters =
        semesters.filter((semester) => {

            const text = `

                ${semester.name || ""}
                ${semester.semesterName || ""}
                ${semester.semester || ""}
                ${semester.academicYear || ""}
                ${semester.year || ""}
                ${semester.status || ""}

            `.toLowerCase();

            return text.includes(
                search.toLowerCase()
            );

        });


    // =====================================================
    // STATUS
    // =====================================================

    const getStatus = (semester) => {

        if (
            semester.status === "active" ||
            semester.status === "Active"
        ) {

            return "Active";

        }

        return "Inactive";

    };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="admin-semesters-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="semester-header">

                <div>

                    <button
                        className="semester-back-btn"
                        onClick={() =>
                            navigate("/admin/dashboard")
                        }
                    >
                        ← Dashboard
                    </button>


                    <h1>
                        Semester Management
                    </h1>

                    <p>
                        Manage all semesters in NIELIT ERP.
                    </p>

                </div>


                <div className="semester-total-card">

                    <div className="semester-total-icon">

                        <FaGraduationCap />

                    </div>

                    <div>

                        <span>
                            Total Semesters
                        </span>

                        <strong>
                            {semesters.length}
                        </strong>

                    </div>

                </div>

            </div>


            {/* =================================================
                SEARCH / ACTION BAR
            ================================================= */}

            <div className="semester-toolbar">

                <div className="semester-search">

                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Search by semester or academic year..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>


                <button
                    className="add-semester-btn"
                    onClick={() =>
                        navigate("/admin/semesters/add")
                    }
                >

                    <FaPlus />

                    Add Semester

                </button>

            </div>


            {/* =================================================
                RESULT COUNT
            ================================================= */}

            <div className="semester-result-count">

                <FaFilter />

                Showing{" "}

                <strong>
                    {filteredSemesters.length}
                </strong>{" "}

                of{" "}

                <strong>
                    {semesters.length}
                </strong>{" "}

                semesters

            </div>


            {/* =================================================
                TABLE
            ================================================= */}

            <div className="semester-table-wrapper">

                <table className="semester-table">

                    <thead>

                        <tr>

                            <th>#</th>

                            <th>SEMESTER</th>

                            <th>ACADEMIC YEAR</th>

                            <th>START DATE</th>

                            <th>END DATE</th>

                            <th>STATUS</th>

                            <th>ACTIONS</th>

                        </tr>

                    </thead>


                    <tbody>

                        {loading ? (

                            <tr>

                                <td
                                    colSpan="7"
                                    className="semester-empty"
                                >
                                    Loading semesters...
                                </td>

                            </tr>

                        ) : filteredSemesters.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="7"
                                    className="semester-empty"
                                >
                                    No semesters found.
                                </td>

                            </tr>

                        ) : (

                            filteredSemesters.map(
                                (semester, index) => {

                                    const id =
                                        semester._id ||
                                        semester.id;


                                    return (

                                        <tr
                                            key={id}
                                        >

                                            <td>
                                                {index + 1}
                                            </td>


                                            <td>

                                                <span className="semester-name">

                                                    {
                                                        semester.name ||
                                                        semester.semesterName ||
                                                        semester.semester ||
                                                        `Semester ${index + 1}`
                                                    }

                                                </span>

                                            </td>


                                            <td>

                                                {
                                                    semester.academicYear ||
                                                    semester.year ||
                                                    "-"
                                                }

                                            </td>


                                            <td>

                                                {
                                                    semester.startDate
                                                        ? new Date(
                                                            semester.startDate
                                                        ).toLocaleDateString()
                                                        : "-"
                                                }

                                            </td>


                                            <td>

                                                {
                                                    semester.endDate
                                                        ? new Date(
                                                            semester.endDate
                                                        ).toLocaleDateString()
                                                        : "-"
                                                }

                                            </td>


                                            <td>

                                                <span
                                                    className={`semester-status ${
                                                        getStatus(
                                                            semester
                                                        ).toLowerCase()
                                                    }`}
                                                >

                                                    {
                                                        getStatus(
                                                            semester
                                                        )
                                                    }

                                                </span>

                                            </td>


                                            <td>

                                                <div className="semester-actions">

                                                    <button
                                                        className="semester-view-btn"
                                                        title="View"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/semesters/${id}`
                                                            )
                                                        }
                                                    >

                                                        <FaEye />

                                                    </button>


                                                    <button
                                                        className="semester-edit-btn"
                                                        title="Edit"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/semesters/edit/${id}`
                                                            )
                                                        }
                                                    >

                                                        <FaEdit />

                                                    </button>


                                                    <button
                                                        className="semester-delete-btn"
                                                        title="Delete"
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
                            )

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );

}