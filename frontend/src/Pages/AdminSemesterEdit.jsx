import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FaGraduationCap,
    FaSave
} from "react-icons/fa";

import "./AdminSemesterEdit.css";

export default function AdminSemesterEdit() {

    const navigate = useNavigate();
    const { semesterId } = useParams();

    const [formData, setFormData] = useState({
        semester: "",
        academicYear: "",
        startDate: "",
        endDate: "",
        status: "active"
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    // =====================================================
    // VALIDATE ACADEMIC YEAR
    // =====================================================

    const validateAcademicYear = (value) => {
        return /^\d{4}-\d{2}$/.test(
            String(value).trim()
        );
    };


    // =====================================================
    // LOAD SEMESTER
    // =====================================================

    useEffect(() => {

        const loadSemester = async () => {

            try {

                const res = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/semesters/${semesterId}`
                );

                const data = await res.json();

                if (!data.success) {

                    alert(
                        data.message ||
                        "Semester not found."
                    );

                    navigate("/admin/semesters");
                    return;
                }

                const item = data.semester;

                setFormData({
                    semester: item.semester || "",
                    academicYear:
                        item.academicYear || "",
                    startDate:
                        item.startDate
                            ? item.startDate.substring(0, 10)
                            : "",
                    endDate:
                        item.endDate
                            ? item.endDate.substring(0, 10)
                            : "",
                    status:
                        item.status || "active"
                });

            } catch (error) {

                console.error(
                    "Load Semester Error:",
                    error
                );

                alert(
                    "Server error. Please try again."
                );

                navigate("/admin/semesters");

            } finally {

                setLoading(false);

            }

        };

        loadSemester();

    }, [semesterId, navigate]);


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


        // Required fields

        if (
            !formData.semester.trim() ||
            !formData.academicYear.trim() ||
            !formData.startDate ||
            !formData.endDate
        ) {

            alert(
                "Please fill all required fields."
            );

            return;
        }


        // Academic year validation

        if (
            !validateAcademicYear(
                formData.academicYear
            )
        ) {

            alert(
                "Invalid Academic Year. Use format YYYY-YY, for example 2026-27."
            );

            return;
        }


        // Date validation

        if (
            new Date(formData.endDate) <=
            new Date(formData.startDate)
        ) {

            alert(
                "End date must be after start date."
            );

            return;
        }


        setSaving(true);


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/semesters/${semesterId}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify(
                        formData
                    )
                }
            );


            const data = await res.json();


            if (data.success) {

                alert(
                    "Semester updated successfully!"
                );

                navigate(
                    "/admin/semesters"
                );

            } else {

                alert(
                    data.message ||
                    "Failed to update semester."
                );

            }

        } catch (error) {

            console.error(
                "Update Semester Error:",
                error
            );

            alert(
                "Server error. Please try again."
            );

        } finally {

            setSaving(false);

        }

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (
            <div className="semester-edit-loading">
                Loading semester...
            </div>
        );

    }


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="admin-semester-edit-page">


            <button
                className="semester-edit-back"
                onClick={() =>
                    navigate(
                        "/admin/semesters"
                    )
                }
            >
                ← Back to Semesters
            </button>


            <div className="semester-edit-card">


                {/* HEADER */}

                <div className="semester-edit-header">

                    <div className="semester-edit-icon">
                        <FaGraduationCap />
                    </div>

                    <div>

                        <h1>
                            Edit Semester
                        </h1>

                        <p>
                            Update the semester
                            information.
                        </p>

                    </div>

                </div>


                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                >

                    <div className="semester-edit-grid">


                        {/* SEMESTER */}

                        <div className="semester-edit-group">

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

                        <div className="semester-edit-group">

                            <label>
                                Academic Year
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="academicYear"
                                value={
                                    formData.academicYear
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="e.g. 2026-27"
                            />

                        </div>


                        {/* START DATE */}

                        <div className="semester-edit-group">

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

                        <div className="semester-edit-group">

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

                        <div className="semester-edit-group">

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


                    {/* ACTIONS */}

                    <div className="semester-edit-actions">

                        <button
                            type="button"
                            className="semester-edit-cancel"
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
                            className="semester-edit-save"
                            disabled={saving}
                        >

                            <FaSave />

                            {saving
                                ? "Saving..."
                                : "Save Changes"}

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}