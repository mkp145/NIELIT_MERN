import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    FaArrowLeft,
    FaMoneyBillWave,
    FaUser,
    FaReceipt
} from "react-icons/fa";

import "./ViewFee.css";

export default function ViewFee() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [fee, setFee] = useState(null);

    const [loading, setLoading] =
        useState(true);


    // =====================================================
    // LOAD FEE
    // =====================================================

    useEffect(() => {

        const loadFee = async () => {

            try {

                const res = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/fees/${id}`
                );

                const data =
                    await res.json();

                if (data.success) {

                    setFee(data.fee);

                } else {

                    alert(
                        data.message ||
                        "Fee record not found."
                    );

                    navigate("/admin/fees");

                }

            } catch (error) {

                console.error(
                    "View Fee Error:",
                    error
                );

                alert(
                    "Unable to connect to server."
                );

                navigate("/admin/fees");

            } finally {

                setLoading(false);

            }

        };

        loadFee();

    }, [id, navigate]);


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
    // DATE
    // =====================================================

    const formatDate = (date) => {

        if (!date) {
            return "-";
        }

        return new Date(
            date
        ).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="view-fee-page">

                <div className="view-fee-loading">

                    Loading fee record...

                </div>

            </div>

        );

    }


    if (!fee) {

        return null;

    }


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="view-fee-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="view-fee-header">

                <button
                    className="view-fee-back"
                    onClick={() =>
                        navigate(
                            "/admin/fees"
                        )
                    }
                >

                    <FaArrowLeft />

                    Back to Fees

                </button>


                <div className="view-fee-title">

                    <div className="view-fee-icon">

                        <FaMoneyBillWave />

                    </div>


                    <div>

                        <h1>
                            Fee Details
                        </h1>

                        <p>
                            View complete payment
                            information
                        </p>

                    </div>

                </div>

            </div>


            {/* =================================================
                MAIN CARD
            ================================================= */}

            <div className="view-fee-card">


                {/* =================================================
                    STUDENT HEADER
                ================================================= */}

                <div className="view-fee-student-header">

                    <div className="view-fee-student-icon">

                        <FaUser />

                    </div>


                    <div>

                        <h2>
                            {fee.studentName}
                        </h2>

                        <p>
                            Student ID:
                            {" "}
                            {fee.studentId}
                        </p>

                    </div>


                    <span
                        className={
                            `view-fee-status ${
                                (
                                    fee.status ||
                                    "Pending"
                                ).toLowerCase()
                            }`
                        }
                    >

                        {fee.status}

                    </span>

                </div>


                {/* =================================================
                    STUDENT INFORMATION
                ================================================= */}

                <div className="view-fee-section">

                    <div className="view-fee-section-title">

                        <FaUser />

                        Student Information

                    </div>


                    <div className="view-fee-details-grid">

                        <div>

                            <span>
                                Student Name
                            </span>

                            <strong>
                                {fee.studentName}
                            </strong>

                        </div>


                        <div>

                            <span>
                                Student ID
                            </span>

                            <strong>
                                {fee.studentId}
                            </strong>

                        </div>


                        <div>

                            <span>
                                Course
                            </span>

                            <strong>
                                {fee.course}
                            </strong>

                        </div>


                        <div>

                            <span>
                                Semester
                            </span>

                            <strong>
                                {fee.semester}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    PAYMENT INFORMATION
                ================================================= */}

                <div className="view-fee-section">

                    <div className="view-fee-section-title">

                        <FaReceipt />

                        Payment Information

                    </div>


                    <div className="view-fee-details-grid">

                        <div>

                            <span>
                                Fee Type
                            </span>

                            <strong>
                                {fee.feeType}
                            </strong>

                        </div>


                        <div>

                            <span>
                                Payment Date
                            </span>

                            <strong>
                                {
                                    formatDate(
                                        fee.paymentDate
                                    )
                                }
                            </strong>

                        </div>


                        <div>

                            <span>
                                Transaction ID
                            </span>

                            <strong>
                                {
                                    fee.transactionId ||
                                    "-"
                                }
                            </strong>

                        </div>


                        <div>

                            <span>
                                Record Created
                            </span>

                            <strong>
                                {
                                    formatDate(
                                        fee.createdAt
                                    )
                                }
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    AMOUNT SUMMARY
                ================================================= */}

                <div className="view-fee-section">

                    <div className="view-fee-section-title">

                        <FaMoneyBillWave />

                        Fee Summary

                    </div>


                    <div className="view-fee-amounts">


                        <div className="view-fee-amount total">

                            <span>
                                Total Amount
                            </span>

                            <strong>
                                {
                                    formatCurrency(
                                        fee.totalAmount
                                    )
                                }
                            </strong>

                        </div>


                        <div className="view-fee-amount paid">

                            <span>
                                Paid Amount
                            </span>

                            <strong>
                                {
                                    formatCurrency(
                                        fee.paidAmount
                                    )
                                }
                            </strong>

                        </div>


                        <div className="view-fee-amount due">

                            <span>
                                Due Amount
                            </span>

                            <strong>
                                {
                                    formatCurrency(
                                        fee.dueAmount
                                    )
                                }
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    REMARKS
                ================================================= */}

                {fee.remarks && (

                    <div className="view-fee-section">

                        <div className="view-fee-section-title">

                            Remarks

                        </div>

                        <div className="view-fee-remarks">

                            {fee.remarks}

                        </div>

                    </div>

                )}


                {/* =================================================
                    ACTIONS
                ================================================= */}

                <div className="view-fee-actions">

                    <button
                        className="view-fee-edit"
                        onClick={() =>
                            navigate(
                                `/admin/fees/edit/${fee._id}`
                            )
                        }
                    >

                        Edit Fee Record

                    </button>


                    <button
                        className="view-fee-close"
                        onClick={() =>
                            navigate(
                                "/admin/fees"
                            )
                        }
                    >

                        Back to Fees

                    </button>

                </div>

            </div>

        </div>

    );

}