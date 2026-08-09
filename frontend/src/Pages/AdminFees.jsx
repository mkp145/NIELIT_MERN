import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaMoneyBillWave,
    FaSearch,
    FaFilter,
    FaSyncAlt,
    FaPlus,
    FaEye,
    FaEdit,
    FaTrash,
    FaHome
} from "react-icons/fa";

import "./AdminFees.css";

export default function AdminFees() {

    const navigate = useNavigate();

    const [fees, setFees] = useState([]);

    const [search, setSearch] = useState("");

    const [showFilters, setShowFilters] =
        useState(false);

    const [courseFilter, setCourseFilter] =
        useState("");

    const [semesterFilter, setSemesterFilter] =
        useState("");

    const [statusFilter, setStatusFilter] =
        useState("");

    const [loading, setLoading] =
        useState(true);


    // =====================================================
    // LOAD FEES
    // =====================================================

    const loadFees = async () => {

        try {

            setLoading(true);

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/fees`
            );

            const data = await res.json();

            if (data.success) {

                setFees(
                    data.fees || []
                );

            } else {

                alert(
                    data.message ||
                    "Failed to load fees."
                );

            }

        } catch (error) {

            console.error(
                "Fees Error:",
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
    // INITIAL LOAD
    // =====================================================

    useEffect(() => {

        loadFees();

    }, []);


    // =====================================================
    // SEARCH + FILTER
    // =====================================================

    const filteredFees =
        fees.filter((fee) => {

            const searchText =
                search.toLowerCase().trim();


            const studentName =
                fee.studentName || "";

            const studentId =
                fee.studentId || "";

            const course =
                fee.course || "";

            const feeType =
                fee.feeType || "";


            const matchesSearch =

                studentName
                    .toLowerCase()
                    .includes(searchText)

                ||

                studentId
                    .toLowerCase()
                    .includes(searchText)

                ||

                course
                    .toLowerCase()
                    .includes(searchText)

                ||

                feeType
                    .toLowerCase()
                    .includes(searchText);


            const matchesCourse =
                !courseFilter ||
                fee.course === courseFilter;


            const matchesSemester =
                !semesterFilter ||
                fee.semester === semesterFilter;


            const matchesStatus =
                !statusFilter ||
                fee.status === statusFilter;


            return (
                matchesSearch &&
                matchesCourse &&
                matchesSemester &&
                matchesStatus
            );

        });


    // =====================================================
    // STATISTICS
    // =====================================================

    const totalFees =
        fees.reduce(
            (sum, fee) =>
                sum +
                Number(
                    fee.totalAmount || 0
                ),
            0
        );


    const totalPaid =
        fees.reduce(
            (sum, fee) =>
                sum +
                Number(
                    fee.paidAmount || 0
                ),
            0
        );


    const totalPending =
        fees.reduce(
            (sum, fee) =>
                sum +
                Number(
                    fee.dueAmount || 0
                ),
            0
        );


    const paidCount =
        fees.filter(
            (fee) =>
                fee.status === "Paid"
        ).length;


    const pendingCount =
        fees.filter(
            (fee) =>
                fee.status === "Pending"
        ).length;


    // =====================================================
    // CURRENCY
    // =====================================================

    const formatCurrency = (amount) => {

        return new Intl.NumberFormat(
            "en-IN",
            {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0
            }
        ).format(
            Number(amount || 0)
        );

    };


    // =====================================================
    // DELETE
    // =====================================================

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this fee record?"
            );


        if (!confirmDelete) {
            return;
        }


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/fees/${id}`,
                {
                    method: "DELETE"
                }
            );


            const data =
                await res.json();


            if (data.success) {

                alert(
                    "Fee record deleted successfully."
                );

                loadFees();

            } else {

                alert(
                    data.message ||
                    "Failed to delete fee."
                );

            }

        } catch (error) {

            console.error(
                "Delete Fee Error:",
                error
            );

            alert(
                "Server error."
            );

        }

    };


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
    // UI
    // =====================================================

    return (

        <div className="admin-fees-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="fees-header">

                <button
                    className="fees-back-btn"
                    onClick={() =>
                        navigate(
                            "/admin/dashboard"
                        )
                    }
                >

                    <FaHome />

                    Back to Dashboard

                </button>


                <div className="fees-title-row">

                    <div className="fees-title-left">

                        <div className="fees-title-icon">

                            <FaMoneyBillWave />

                        </div>


                        <div>

                            <h1>
                                Fees
                            </h1>

                            <p>
                                Manage student fee
                                records and payments
                            </p>

                        </div>

                    </div>


                    <button
                        className="fees-add-btn"
                        onClick={() =>
                            navigate(
                                "/admin/fees/add"
                            )
                        }
                    >

                        <FaPlus />

                        Add Fee Record

                    </button>

                </div>

            </div>


            {/* =================================================
                TOOLBAR
            ================================================= */}

            <div className="fees-toolbar">

                <div className="fees-search">

                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Search student, ID, course..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>


                <button
                    className="fees-filter-btn"
                    onClick={() =>
                        setShowFilters(
                            !showFilters
                        )
                    }
                >

                    <FaFilter />

                    Filters

                </button>


                <button
                    className="fees-refresh-btn"
                    onClick={loadFees}
                    title="Refresh"
                >

                    <FaSyncAlt />

                </button>

            </div>


            {/* =================================================
                FILTERS
            ================================================= */}

            {showFilters && (

                <div className="fees-filter-panel">


                    <div className="fees-filter-group">

                        <label>
                            Course
                        </label>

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

                            <option value="B.Tech CSE">
                                B.Tech CSE
                            </option>

                            <option value="BCA">
                                BCA
                            </option>

                        </select>

                    </div>


                    <div className="fees-filter-group">

                        <label>
                            Semester
                        </label>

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

                            <option value="Sem 1">
                                Semester 1
                            </option>

                            <option value="Sem 2">
                                Semester 2
                            </option>

                            <option value="Sem 3">
                                Semester 3
                            </option>

                            <option value="Sem 4">
                                Semester 4
                            </option>

                            <option value="Sem 5">
                                Semester 5
                            </option>

                            <option value="Sem 6">
                                Semester 6
                            </option>

                            <option value="Sem 7">
                                Semester 7
                            </option>

                            <option value="Sem 8">
                                Semester 8
                            </option>

                        </select>

                    </div>


                    <div className="fees-filter-group">

                        <label>
                            Payment Status
                        </label>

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

                            <option value="Paid">
                                Paid
                            </option>

                            <option value="Partial">
                                Partial
                            </option>

                            <option value="Pending">
                                Pending
                            </option>

                        </select>

                    </div>


                    <button
                        className="fees-reset-btn"
                        onClick={
                            resetFilters
                        }
                    >
                        Reset Filters
                    </button>

                </div>

            )}


            {/* =================================================
                STATISTICS
            ================================================= */}

            <div className="fees-stats">

                <div className="fees-stat-card">

                    <span>
                        Total Fees
                    </span>

                    <strong>
                        {formatCurrency(
                            totalFees
                        )}
                    </strong>

                </div>


                <div className="fees-stat-card paid">

                    <span>
                        Collected
                    </span>

                    <strong>
                        {formatCurrency(
                            totalPaid
                        )}
                    </strong>

                    <small>
                        {paidCount} fully paid
                    </small>

                </div>


                <div className="fees-stat-card pending">

                    <span>
                        Pending
                    </span>

                    <strong>
                        {formatCurrency(
                            totalPending
                        )}
                    </strong>

                    <small>
                        {pendingCount} pending
                    </small>

                </div>

            </div>


            {/* =================================================
                TABLE
            ================================================= */}

            <div className="fees-table-container">

                <table className="fees-table">

                    <thead>

                        <tr>

                            <th>
                                STUDENT
                            </th>

                            <th>
                                COURSE
                            </th>

                            <th>
                                SEMESTER
                            </th>

                            <th>
                                FEE TYPE
                            </th>

                            <th>
                                TOTAL
                            </th>

                            <th>
                                PAID
                            </th>

                            <th>
                                DUE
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
                                    className="fees-empty"
                                >

                                    Loading fee records...

                                </td>

                            </tr>

                        ) : filteredFees.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="9"
                                    className="fees-empty"
                                >

                                    No fee records found.

                                </td>

                            </tr>

                        ) : (

                            filteredFees.map(
                                (fee) => (

                                    <tr
                                        key={
                                            fee._id
                                        }
                                    >

                                        <td>

                                            <div className="fee-student">

                                                <div className="fee-student-icon">

                                                    <FaMoneyBillWave />

                                                </div>

                                                <div>

                                                    <strong>
                                                        {
                                                            fee.studentName
                                                        }
                                                    </strong>

                                                    <small>
                                                        ID: {
                                                            fee.studentId
                                                        }
                                                    </small>

                                                </div>

                                            </div>

                                        </td>


                                        <td>
                                            {
                                                fee.course
                                            }
                                        </td>


                                        <td>

                                            <span className="fee-semester">

                                                {
                                                    fee.semester
                                                }

                                            </span>

                                        </td>


                                        <td>
                                            {
                                                fee.feeType
                                            }
                                        </td>


                                        <td>

                                            <strong>
                                                {
                                                    formatCurrency(
                                                        fee.totalAmount
                                                    )
                                                }
                                            </strong>

                                        </td>


                                        <td>

                                            <span className="fee-paid">

                                                {
                                                    formatCurrency(
                                                        fee.paidAmount
                                                    )
                                                }

                                            </span>

                                        </td>


                                        <td>

                                            <span
                                                className={
                                                    Number(
                                                        fee.dueAmount
                                                    ) > 0
                                                        ? "fee-due"
                                                        : "fee-no-due"
                                                }
                                            >

                                                {
                                                    formatCurrency(
                                                        fee.dueAmount
                                                    )
                                                }

                                            </span>

                                        </td>


                                        <td>

                                            <span
                                                className={
                                                    `fee-status ${
                                                        (
                                                            fee.status ||
                                                            "Pending"
                                                        ).toLowerCase()
                                                    }`
                                                }
                                            >

                                                {
                                                    fee.status
                                                }

                                            </span>

                                        </td>


                                        <td>

                                            <div className="fee-actions">

                                                <button
                                                    className="fee-action-view"
                                                    title="View"
                                                    onClick={() =>
                                                        navigate(
                                                            `/admin/fees/view/${fee._id}`
                                                        )
                                                    }
                                                >

                                                    <FaEye />

                                                </button>


                                                <button
                                                    className="fee-action-edit"
                                                    title="Edit"
                                                    onClick={() =>
                                                        navigate(
                                                            `/admin/fees/edit/${fee._id}`
                                                        )
                                                    }
                                                >

                                                    <FaEdit />

                                                </button>


                                                <button
                                                    className="fee-action-delete"
                                                    title="Delete"
                                                    onClick={() =>
                                                        handleDelete(
                                                            fee._id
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

    );

}