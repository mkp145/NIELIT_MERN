import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    FaArrowLeft,
    FaMoneyBillWave,
    FaUser,
    FaSave
} from "react-icons/fa";

import "./EditFee.css";

export default function EditFee() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);

    const [form, setForm] = useState({

        studentId: "",
        studentName: "",
        course: "",
        semester: "",
        feeType: "",
        totalAmount: "",
        paidAmount: "",
        paymentDate: "",
        transactionId: "",
        remarks: ""

    });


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

                if (!data.success) {

                    alert(
                        data.message ||
                        "Fee record not found."
                    );

                    navigate("/admin/fees");

                    return;
                }


                const fee = data.fee;


                setForm({

                    studentId:
                        fee.studentId || "",

                    studentName:
                        fee.studentName || "",

                    course:
                        fee.course || "",

                    semester:
                        fee.semester || "",

                    feeType:
                        fee.feeType || "",

                    totalAmount:
                        fee.totalAmount ?? "",

                    paidAmount:
                        fee.paidAmount ?? "",

                    paymentDate:
                        fee.paymentDate
                            ? new Date(
                                fee.paymentDate
                            )
                                .toISOString()
                                .split("T")[0]
                            : "",

                    transactionId:
                        fee.transactionId || "",

                    remarks:
                        fee.remarks || ""

                });

            } catch (error) {

                console.error(
                    "Load Fee Error:",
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
    // HANDLE CHANGE
    // =====================================================

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;


        setForm(
            (prev) => ({
                ...prev,
                [name]: value
            })
        );

    };


    // =====================================================
    // SUBMIT
    // =====================================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        // -------------------------------------------------
        // REQUIRED FIELDS
        // -------------------------------------------------

        if (
            !form.studentId.trim() ||
            !form.studentName.trim() ||
            !form.course ||
            !form.semester ||
            !form.feeType ||
            form.totalAmount === ""
        ) {

            alert(
                "Please fill all required fields."
            );

            return;

        }


        const total =
            Number(form.totalAmount);


        const paid =
            Number(
                form.paidAmount || 0
            );


        // -------------------------------------------------
        // AMOUNT VALIDATION
        // -------------------------------------------------

        if (
            !Number.isFinite(total) ||
            total <= 0
        ) {

            alert(
                "Total amount must be greater than 0."
            );

            return;

        }


        if (
            !Number.isFinite(paid) ||
            paid < 0
        ) {

            alert(
                "Paid amount cannot be negative."
            );

            return;

        }


        if (paid > total) {

            alert(
                "Paid amount cannot exceed total amount."
            );

            return;

        }


        // -------------------------------------------------
        // SAVE
        // -------------------------------------------------

        try {

            setSaving(true);


            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/fees/${id}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        studentId:
                            form.studentId.trim(),

                        studentName:
                            form.studentName.trim(),

                        course:
                            form.course,

                        semester:
                            form.semester,

                        feeType:
                            form.feeType,

                        totalAmount:
                            total,

                        paidAmount:
                            paid,

                        paymentDate:
                            form.paymentDate ||
                            undefined,

                        transactionId:
                            form.transactionId.trim(),

                        remarks:
                            form.remarks.trim()

                    })
                }
            );


            const data =
                await res.json();


            if (data.success) {

                alert(
                    "Fee record updated successfully!"
                );


                navigate(
                    `/admin/fees/view/${id}`
                );

            } else {

                alert(
                    data.message ||
                    "Failed to update fee record."
                );

            }

        } catch (error) {

            console.error(
                "Update Fee Error:",
                error
            );

            alert(
                "Unable to connect to server."
            );

        } finally {

            setSaving(false);

        }

    };


    // =====================================================
    // LOADING SCREEN
    // =====================================================

    if (loading) {

        return (

            <div className="edit-fee-page">

                <div className="edit-fee-loading">

                    Loading fee record...

                </div>

            </div>

        );

    }


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="edit-fee-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="edit-fee-header">

                <button
                    className="edit-fee-back"
                    onClick={() =>
                        navigate(
                            `/admin/fees/view/${id}`
                        )
                    }
                >

                    <FaArrowLeft />

                    Back to Fee Details

                </button>


                <div className="edit-fee-title">

                    <div className="edit-fee-icon">

                        <FaMoneyBillWave />

                    </div>


                    <div>

                        <h1>
                            Edit Fee Record
                        </h1>

                        <p>
                            Update student payment
                            information
                        </p>

                    </div>

                </div>

            </div>


            {/* =================================================
                FORM
            ================================================= */}

            <form
                className="edit-fee-card"
                onSubmit={handleSubmit}
            >


                {/* =================================================
                    STUDENT INFORMATION
                ================================================= */}

                <div className="edit-fee-section">

                    <div className="edit-fee-section-title">

                        <FaUser />

                        Student Information

                    </div>


                    <div className="edit-fee-grid">


                        <div className="edit-fee-group">

                            <label>
                                Student ID
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="studentId"
                                value={
                                    form.studentId
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter student ID"
                            />

                        </div>


                        <div className="edit-fee-group">

                            <label>
                                Student Name
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="studentName"
                                value={
                                    form.studentName
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter student name"
                            />

                        </div>


                        <div className="edit-fee-group">

                            <label>
                                Course
                                <span>*</span>
                            </label>

                            <select
                                name="course"
                                value={
                                    form.course
                                }
                                onChange={
                                    handleChange
                                }
                            >

                                <option value="">
                                    Select Course
                                </option>

                                <option value="B.Tech CSE">
                                    B.Tech CSE
                                </option>

                                <option value="BCA">
                                    BCA
                                </option>

                            </select>

                        </div>


                        <div className="edit-fee-group">

                            <label>
                                Semester
                                <span>*</span>
                            </label>

                            <select
                                name="semester"
                                value={
                                    form.semester
                                }
                                onChange={
                                    handleChange
                                }
                            >

                                <option value="">
                                    Select Semester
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

                    </div>

                </div>


                {/* =================================================
                    PAYMENT INFORMATION
                ================================================= */}

                <div className="edit-fee-section">

                    <div className="edit-fee-section-title">

                        <FaMoneyBillWave />

                        Payment Information

                    </div>


                    <div className="edit-fee-grid">


                        <div className="edit-fee-group">

                            <label>
                                Fee Type
                                <span>*</span>
                            </label>

                            <select
                                name="feeType"
                                value={
                                    form.feeType
                                }
                                onChange={
                                    handleChange
                                }
                            >

                                <option value="">
                                    Select Fee Type
                                </option>

                                <option value="Tuition Fee">
                                    Tuition Fee
                                </option>

                                <option value="Examination Fee">
                                    Examination Fee
                                </option>

                                <option value="Library Fee">
                                    Library Fee
                                </option>

                                <option value="Hostel Fee">
                                    Hostel Fee
                                </option>

                                <option value="Other">
                                    Other
                                </option>

                            </select>

                        </div>


                        <div className="edit-fee-group">

                            <label>
                                Total Amount
                                <span>*</span>
                            </label>

                            <input
                                type="number"
                                name="totalAmount"
                                min="1"
                                step="1"
                                value={
                                    form.totalAmount
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter total amount"
                            />

                        </div>


                        <div className="edit-fee-group">

                            <label>
                                Paid Amount
                            </label>

                            <input
                                type="number"
                                name="paidAmount"
                                min="0"
                                step="1"
                                value={
                                    form.paidAmount
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter paid amount"
                            />

                        </div>


                        <div className="edit-fee-group">

                            <label>
                                Payment Date
                            </label>

                            <input
                                type="date"
                                name="paymentDate"
                                value={
                                    form.paymentDate
                                }
                                onChange={
                                    handleChange
                                }
                            />

                        </div>


                        <div className="edit-fee-group edit-fee-full">

                            <label>
                                Transaction ID
                            </label>

                            <input
                                type="text"
                                name="transactionId"
                                value={
                                    form.transactionId
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter transaction/reference ID"
                            />

                        </div>


                        <div className="edit-fee-group edit-fee-full">

                            <label>
                                Remarks
                            </label>

                            <textarea
                                name="remarks"
                                rows="4"
                                value={
                                    form.remarks
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Add any additional remarks..."
                            />

                        </div>

                    </div>

                </div>


                {/* =================================================
                    ACTIONS
                ================================================= */}

                <div className="edit-fee-actions">

                    <button
                        type="button"
                        className="edit-fee-cancel"
                        onClick={() =>
                            navigate(
                                `/admin/fees/view/${id}`
                            )
                        }
                        disabled={saving}
                    >

                        Cancel

                    </button>


                    <button
                        type="submit"
                        className="edit-fee-submit"
                        disabled={saving}
                    >

                        <FaSave />

                        {saving
                            ? "Saving..."
                            : "Update Fee Record"}

                    </button>

                </div>

            </form>

        </div>

    );

}