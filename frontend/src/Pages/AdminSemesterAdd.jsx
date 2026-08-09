import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaGraduationCap,
    FaSave
} from "react-icons/fa";

import "./AdminSemesterAdd.css";

export default function AdminSemesterAdd() {

    const navigate = useNavigate();

    const validateAcademicYear = (value) => {
        const regex = /^\d{4}-\d{2}$/;
        return regex.test(String(value).trim());
    };

    const [formData, setFormData] = useState({
        semester: "",
        academicYear: "",
        startDate: "",
        endDate: "",
        status: "active"
    });

    const [loading, setLoading] = useState(false);


    // =====================================================
    // HANDLE CHANGE
    // =====================================================

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

    };


    // =====================================================
    // SUBMIT
    // =====================================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (
            !formData.semester ||
            !formData.academicYear ||
            !formData.startDate ||
            !formData.endDate
        ) {

            alert(
                "Please fill all required fields."
            );

            return;
        }

        if (!validateAcademicYear(formData.academicYear)) {

            alert(
                "Invalid Academic Year. Use format YYYY-YY, for example 2026-27."
            );

            return;
        }


        if (
            new Date(formData.endDate) <=
            new Date(formData.startDate)
        ) {

            alert(
                "End date must be after start date."
            );

            return;
        }


        setLoading(true);


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/semesters`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify(
                        formData
                    )
                }
            );


            const data =
                await res.json();


            if (data.success) {

                alert(
                    "Semester added successfully!"
                );

                navigate(
                    "/admin/semesters"
                );

            } else {

                alert(
                    data.message ||
                    "Failed to add semester."
                );

            }

        } catch (err) {

            console.error(
                "Add Semester Error:",
                err
            );

            alert(
                "Server Error. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="admin-semester-add-page">


            {/* =================================================
                BACK
            ================================================= */}

            <button
                className="semester-add-back"
                onClick={() =>
                    navigate(
                        "/admin/semesters"
                    )
                }
            >
                ← Back to Semesters
            </button>


            {/* =================================================
                FORM CARD
            ================================================= */}

            <div className="semester-add-card">


                {/* =================================================
                    HEADER
                ================================================= */}

                <div className="semester-add-header">

                    <div className="semester-add-icon">

                        <FaGraduationCap />

                    </div>

                    <div>

                        <h1>
                            Add Semester
                        </h1>

                        <p>
                            Enter the basic details
                            of the semester.
                        </p>

                    </div>

                </div>


                {/* =================================================
                    FORM
                ================================================= */}

                <form
                    onSubmit={handleSubmit}
                >


                    <div className="semester-form-grid">


                        {/* SEMESTER */}

                        <div className="semester-form-group">

                            <label>
                                Semester
                                <span>*</span>
                            </label>

                            <select
                                name="semester"
                                value={
                                    formData.semester
                                }
                                onChange={
                                    handleChange
                                }
                            >

                                <option value="">
                                    Select Semester
                                </option>

                                <option value="Semester 1">
                                    Semester 1
                                </option>

                                <option value="Semester 2">
                                    Semester 2
                                </option>

                                <option value="Semester 3">
                                    Semester 3
                                </option>

                                <option value="Semester 4">
                                    Semester 4
                                </option>

                                <option value="Semester 5">
                                    Semester 5
                                </option>

                                <option value="Semester 6">
                                    Semester 6
                                </option>

                                <option value="Semester 7">
                                    Semester 7
                                </option>

                                <option value="Semester 8">
                                    Semester 8
                                </option>

                            </select>

                        </div>


                        {/* ACADEMIC YEAR */}

                        <div className="semester-form-group">

                            <label>
                                Academic Year
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="academicYear"
                                placeholder="e.g. 2026-27"
                                value={
                                    formData.academicYear
                                }
                                onChange={
                                    handleChange
                                }
                            />

                        </div>


                        {/* START DATE */}

                        <div className="semester-form-group">

                            <label>
                                Start Date
                                <span>*</span>
                            </label>

                            <input
                                type="date"
                                name="startDate"
                                value={
                                    formData.startDate
                                }
                                onChange={
                                    handleChange
                                }
                            />

                        </div>


                        {/* END DATE */}

                        <div className="semester-form-group">

                            <label>
                                End Date
                                <span>*</span>
                            </label>

                            <input
                                type="date"
                                name="endDate"
                                value={
                                    formData.endDate
                                }
                                onChange={
                                    handleChange
                                }
                            />

                        </div>


                        {/* STATUS */}

                        <div className="semester-form-group">

                            <label>
                                Status
                            </label>

                            <select
                                name="status"
                                value={
                                    formData.status
                                }
                                onChange={
                                    handleChange
                                }
                            >

                                <option value="active">
                                    Active
                                </option>

                                <option value="inactive">
                                    Inactive
                                </option>

                            </select>

                        </div>

                    </div>


                    {/* =================================================
                        BUTTONS
                    ================================================= */}

                    <div className="semester-form-actions">

                        <button
                            type="button"
                            className="semester-cancel-btn"
                            onClick={() =>
                                navigate(
                                    "/admin/semesters"
                                )
                            }
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            className="semester-save-btn"
                            disabled={loading}
                        >

                            <FaSave />

                            {loading
                                ? "Saving..."
                                : "Save Semester"}

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}