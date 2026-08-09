import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaArrowLeft,
    FaMoneyBillWave,
    FaUser,
    FaSave
} from "react-icons/fa";

import "./AddFee.css";

export default function AddFee() {

    const navigate = useNavigate();

    // =====================================================
    // STATES
    // =====================================================

    const [courses, setCourses] = useState([]);
    const [semesters, setSemesters] = useState([]);

    const [loadingCourses, setLoadingCourses] =
        useState(true);

    const [loadingSemesters, setLoadingSemesters] =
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
    // LOAD COURSES
    // =====================================================

    useEffect(() => {

        const loadCourses = async () => {

            try {

                const res = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/courses`
                );

                const data = await res.json();

                if (data.success) {

                    setCourses(
                        data.courses || []
                    );

                } else {

                    console.error(
                        data.message ||
                        "Failed to load courses."
                    );

                }

            } catch (error) {

                console.error(
                    "Course Fetch Error:",
                    error
                );

            } finally {

                setLoadingCourses(false);

            }

        };

        loadCourses();

    }, []);


    // =====================================================
    // LOAD SEMESTERS
    // =====================================================

    useEffect(() => {

        const loadSemesters = async () => {

            try {

                const res = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/semesters`
                );

                const data = await res.json();

                if (data.success) {

                    setSemesters(
                        data.semesters || []
                    );

                } else {

                    console.error(
                        data.message ||
                        "Failed to load semesters."
                    );

                }

            } catch (error) {

                console.error(
                    "Semester Fetch Error:",
                    error
                );

            } finally {

                setLoadingSemesters(false);

            }

        };

        loadSemesters();

    }, []);


    // =====================================================
    // HANDLE CHANGE
    // =====================================================

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;


        // =================================================
        // STUDENT ID
        // Only positive digits
        // =================================================

        if (name === "studentId") {

            if (!/^\d*$/.test(value)) {
                return;
            }

            setForm((prev) => ({
                ...prev,
                studentId: value
            }));

            return;
        }


        // =================================================
        // STUDENT NAME
        // =================================================

        if (name === "studentName") {

            if (!/^[a-zA-Z\s.'-]*$/.test(value)) {
                return;
            }

            setForm((prev) => ({
                ...prev,
                studentName: value
            }));

            return;
        }


        // =================================================
        // TOTAL / PAID AMOUNT
        // =================================================

        if (
            name === "totalAmount" ||
            name === "paidAmount"
        ) {

            /*
             * Allows:
             * 100
             * 100.5
             * 100.55
             *
             * Doesn't allow:
             * -100
             * abc
             * 10.555
             */

            if (
                !/^\d*(\.\d{0,2})?$/.test(value)
            ) {
                return;
            }

            setForm((prev) => ({
                ...prev,
                [name]: value
            }));

            return;
        }


        // =================================================
        // TRANSACTION ID
        // =================================================

        if (name === "transactionId") {

            /*
             * Don't allow negative values.
             */

            if (value.includes("-")) {
                return;
            }

            setForm((prev) => ({
                ...prev,
                transactionId: value
            }));

            return;
        }


        // =================================================
        // REMARKS
        // =================================================

        if (name === "remarks") {

            if (value.length > 500) {
                return;
            }

            setForm((prev) => ({
                ...prev,
                remarks: value
            }));

            return;
        }


        // =================================================
        // OTHER FIELDS
        // =================================================

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));

    };


    // =====================================================
    // COURSE NAME
    // =====================================================

    const getCourseName = (course) => {

        return (
            course.name ||
            course.courseName ||
            course.title ||
            ""
        );

    };


    // =====================================================
    // SEMESTER NAME
    // =====================================================

    const getSemesterName = (semester) => {

        return (
            semester.name ||
            semester.semesterName ||
            semester.title ||
            semester.semester ||
            ""
        );

    };


    // =====================================================
    // SUBMIT
    // =====================================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        // =================================================
        // REQUIRED FIELDS
        // =================================================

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


        // =================================================
        // STUDENT ID
        // =================================================

        const studentId =
            form.studentId.trim();


        if (
            !/^[1-9]\d*$/.test(studentId)
        ) {

            alert(
                "Student ID must contain positive numbers only."
            );

            return;

        }


        // =================================================
        // STUDENT NAME
        // =================================================

        const studentName =
            form.studentName.trim();


        if (
            studentName.length < 2 ||
            !/^[a-zA-Z\s.'-]+$/.test(
                studentName
            )
        ) {

            alert(
                "Please enter a valid student name."
            );

            return;

        }


        // =================================================
        // COURSE
        // =================================================

        if (!form.course) {

            alert(
                "Please select a course."
            );

            return;

        }


        // =================================================
        // SEMESTER
        // =================================================

        if (!form.semester) {

            alert(
                "Please select a semester."
            );

            return;

        }


        // =================================================
        // FEE TYPE
        // =================================================

        if (!form.feeType) {

            alert(
                "Please select a fee type."
            );

            return;

        }


        // =================================================
        // TOTAL AMOUNT
        // =================================================

        const total =
            Number(form.totalAmount);


        if (
            !Number.isFinite(total) ||
            total <= 0
        ) {

            alert(
                "Total amount must be greater than 0."
            );

            return;

        }


        // =================================================
        // PAID AMOUNT
        // =================================================

        const paid =
            Number(
                form.paidAmount || 0
            );


        if (
            !Number.isFinite(paid) ||
            paid < 0
        ) {

            alert(
                "Paid amount cannot be negative."
            );

            return;

        }


        // =================================================
        // PAID > TOTAL
        // =================================================

        if (paid > total) {

            alert(
                "Paid amount cannot exceed total amount."
            );

            return;

        }


        // =================================================
        // TRANSACTION ID
        // =================================================

        const transactionId =
            form.transactionId.trim();


        if (transactionId) {

            if (
                transactionId.length < 3 ||
                transactionId.startsWith("-")
            ) {

                alert(
                    "Please enter a valid Transaction ID."
                );

                return;

            }

        }


        // =================================================
        // REMARKS
        // =================================================

        const remarks =
            form.remarks.trim();


        if (remarks.length > 500) {

            alert(
                "Remarks cannot exceed 500 characters."
            );

            return;

        }


        // =================================================
        // PAYMENT DATE
        // =================================================

        if (form.paymentDate) {

            const selectedDate =
                new Date(
                    `${form.paymentDate}T00:00:00`
                );

            const today =
                new Date();

            today.setHours(
                23,
                59,
                59,
                999
            );


            // Invalid date

            if (
                Number.isNaN(
                    selectedDate.getTime()
                )
            ) {

                alert(
                    "Please enter a valid payment date."
                );

                return;

            }


            // Future date

            if (
                selectedDate > today
            ) {

                alert(
                    "Payment date cannot be in the future."
                );

                return;

            }

        }


        // =================================================
        // SAVE
        // =================================================

        try {

            setSaving(true);


            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/fees`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        studentId:
                            studentId,

                        studentName:
                            studentName,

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
                            null,

                        transactionId:
                            transactionId,

                        remarks:
                            remarks

                    })

                }
            );


            const data =
                await res.json();


            // =================================================
            // SUCCESS
            // =================================================

            if (data.success) {

                alert(
                    "Fee record added successfully!"
                );

                navigate(
                    "/admin/fees"
                );

            } else {

                alert(
                    data.message ||
                    "Failed to add fee record."
                );

            }

        } catch (error) {

            console.error(
                "Add Fee Error:",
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
    // RESET FORM
    // =====================================================

    const handleReset = () => {

        setForm({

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

    };


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="add-fee-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="add-fee-header">


                <button
                    type="button"
                    className="add-fee-back"
                    onClick={() =>
                        navigate(
                            "/admin/fees"
                        )
                    }
                >

                    <FaArrowLeft />

                    Back to Fees

                </button>


                <div className="add-fee-title">


                    <div className="add-fee-icon">

                        <FaMoneyBillWave />

                    </div>


                    <div>

                        <h1>
                            Add Fee Record
                        </h1>

                        <p>
                            Add a new student
                            fee/payment record
                        </p>

                    </div>

                </div>

            </div>


            {/* =================================================
                FORM
            ================================================= */}

            <form
                className="add-fee-card"
                onSubmit={handleSubmit}
                noValidate
            >


                {/* =================================================
                    STUDENT INFORMATION
                ================================================= */}

                <div className="add-fee-section">


                    <div className="add-fee-section-title">

                        <FaUser />

                        Student Information

                    </div>


                    <div className="add-fee-grid">


                        {/* STUDENT ID */}

                        <div className="add-fee-group">

                            <label>

                                Student ID

                                <span>
                                    *
                                </span>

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
                                inputMode="numeric"
                                maxLength="20"
                                autoComplete="off"
                            />

                        </div>


                        {/* STUDENT NAME */}

                        <div className="add-fee-group">

                            <label>

                                Student Name

                                <span>
                                    *
                                </span>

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
                                maxLength="100"
                                autoComplete="off"
                            />

                        </div>


                        {/* COURSE */}

                        <div className="add-fee-group">

                            <label>

                                Course

                                <span>
                                    *
                                </span>

                            </label>


                            <select
                                name="course"
                                value={
                                    form.course
                                }
                                onChange={
                                    handleChange
                                }
                                disabled={
                                    loadingCourses
                                }
                            >

                                <option value="">

                                    {loadingCourses
                                        ? "Loading courses..."
                                        : "Select Course"}

                                </option>


                                {courses.map(
                                    (course) => {

                                        const courseName =
                                            getCourseName(
                                                course
                                            );


                                        if (
                                            !courseName
                                        ) {
                                            return null;
                                        }


                                        return (

                                            <option
                                                key={
                                                    course._id
                                                }
                                                value={
                                                    courseName
                                                }
                                            >

                                                {
                                                    courseName
                                                }

                                            </option>

                                        );

                                    }
                                )}

                            </select>

                        </div>


                        {/* SEMESTER */}

                        <div className="add-fee-group">

                            <label>

                                Semester

                                <span>
                                    *
                                </span>

                            </label>


                            <select
                                name="semester"
                                value={
                                    form.semester
                                }
                                onChange={
                                    handleChange
                                }
                                disabled={
                                    loadingSemesters
                                }
                            >

                                <option value="">

                                    {loadingSemesters
                                        ? "Loading semesters..."
                                        : "Select Semester"}

                                </option>


                                {semesters.map(
                                    (semester) => {

                                        const semesterName =
                                            getSemesterName(
                                                semester
                                            );


                                        if (
                                            !semesterName
                                        ) {
                                            return null;
                                        }


                                        return (

                                            <option
                                                key={
                                                    semester._id
                                                }
                                                value={
                                                    semesterName
                                                }
                                            >

                                                {
                                                    semesterName
                                                }

                                            </option>

                                        );

                                    }
                                )}

                            </select>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    PAYMENT INFORMATION
                ================================================= */}

                <div className="add-fee-section">


                    <div className="add-fee-section-title">

                        <FaMoneyBillWave />

                        Payment Information

                    </div>


                    <div className="add-fee-grid">


                        {/* FEE TYPE */}

                        <div className="add-fee-group">

                            <label>

                                Fee Type

                                <span>
                                    *
                                </span>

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


                        {/* TOTAL AMOUNT */}

                        <div className="add-fee-group">

                            <label>

                                Total Amount

                                <span>
                                    *
                                </span>

                            </label>


                            <input
                                type="number"
                                name="totalAmount"
                                value={
                                    form.totalAmount
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter total amount"
                                min="0.01"
                                step="0.01"
                                inputMode="decimal"
                            />

                        </div>


                        {/* PAID AMOUNT */}

                        <div className="add-fee-group">

                            <label>
                                Paid Amount
                            </label>


                            <input
                                type="number"
                                name="paidAmount"
                                value={
                                    form.paidAmount
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter paid amount"
                                min="0"
                                step="0.01"
                                inputMode="decimal"
                            />

                        </div>


                        {/* PAYMENT DATE */}

                        <div className="add-fee-group">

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
                                max={
                                    new Date()
                                        .toISOString()
                                        .split("T")[0]
                                }
                            />

                        </div>


                        {/* TRANSACTION ID */}

                        <div className="add-fee-group add-fee-full">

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
                                maxLength="100"
                                autoComplete="off"
                            />

                        </div>


                        {/* REMARKS */}

                        <div className="add-fee-group add-fee-full">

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
                                maxLength="500"
                            />


                            <div
                                className="remarks-counter"
                            >
                                {
                                    form.remarks.length
                                }
                                /500
                            </div>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    BUTTONS
                ================================================= */}

                <div className="add-fee-actions">


                    {/* RESET */}

                    <button
                        type="button"
                        className="add-fee-reset"
                        onClick={
                            handleReset
                        }
                        disabled={
                            saving
                        }
                    >

                        Reset

                    </button>


                    {/* CANCEL */}

                    <button
                        type="button"
                        className="add-fee-cancel"
                        onClick={() =>
                            navigate(
                                "/admin/fees"
                            )
                        }
                        disabled={
                            saving
                        }
                    >

                        Cancel

                    </button>


                    {/* SAVE */}

                    <button
                        type="submit"
                        className="add-fee-submit"
                        disabled={
                            saving
                        }
                    >

                        <FaSave />

                        {saving
                            ? "Saving..."
                            : "Save Fee Record"}

                    </button>

                </div>

            </form>

        </div>

    );

}