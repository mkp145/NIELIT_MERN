import { useState } from "react";
import {
    FaBook,
    FaArrowLeft,
    FaSave
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./AdminCourseAdd.css";

export default function AdminCourseAdd() {

    const validateText = (value) => {
        // Allows letters, numbers, spaces, &, -, /, (, ), . and ,
        const regex = /^[A-Za-z0-9\s&().,/+-]+$/;

        return regex.test(value);
    };

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        courseCode: "",
        courseName: "",
        programme: "",
        department: "",
        duration: "",
        semester: "",
        credits: "",
        description: "",
        status: "active"
    });

    const [loading, setLoading] = useState(false);


    // =====================================================
    // HANDLE INPUT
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


        // =================================================
        // REQUIRED FIELDS
        // =================================================

        if (
            !formData.courseCode.trim() ||
            !formData.courseName.trim() ||
            !formData.programme.trim() ||
            !formData.department.trim()
        ) {

            alert(
                "Please fill all required fields."
            );

            return;
        }


        // =================================================
        // SPECIAL CHARACTER VALIDATION
        // =================================================

        const fieldsToValidate = [
            {
                name: "Course Code",
                value: formData.courseCode
            },
            {
                name: "Course Name",
                value: formData.courseName
            },
            {
                name: "Programme",
                value: formData.programme
            },
            {
                name: "Department",
                value: formData.department
            },
            {
                name: "Description",
                value: formData.description
            }
        ];


        for (const field of fieldsToValidate) {

            if (
                field.value.trim() &&
                !validateText(field.value.trim())
            ) {

                alert(
                    `${field.name} contains invalid special characters.\n\nAllowed characters: letters, numbers, spaces, &, -, /, (, ), . and ,`
                );

                return;
            }

        }


        // =================================================
        // DURATION VALIDATION
        // =================================================

        if (
            formData.duration &&
            Number(formData.duration) <= 0
        ) {

            alert(
                "Duration must be greater than 0."
            );

            return;
        }


        // =================================================
        // CREDITS VALIDATION
        // =================================================

        if (
            formData.credits &&
            Number(formData.credits) <= 0
        ) {

            alert(
                "Credits must be greater than 0."
            );

            return;
        }


        // =================================================
        // SEND DATA
        // =================================================

        setLoading(true);


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/courses`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        ...formData,

                        credits:
                            Number(
                                formData.credits
                            ) || 0
                    })
                }
            );


            const data = await res.json();


            if (data.success) {

                alert(
                    "Course added successfully!"
                );

                navigate(
                    "/admin/courses"
                );

            } else {

                alert(
                    data.message ||
                    "Failed to add course."
                );

            }

        } catch (err) {

            console.error(
                "Add Course Error:",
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

        <div className="admin-course-add-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="course-add-header">

                <div>

                    <button
                        className="course-add-back"
                        onClick={() =>
                            navigate(
                                "/admin/courses"
                            )
                        }
                    >
                        <FaArrowLeft />
                        Back to Courses
                    </button>


                    <h1>

                        <FaBook />

                        Add New Course

                    </h1>


                    <p>
                        Add a new course to NIELIT ERP.
                    </p>

                </div>

            </div>


            {/* =================================================
                FORM
            ================================================= */}

            <form
                className="course-form-card"
                onSubmit={handleSubmit}
            >


                {/* =================================================
                    BASIC INFORMATION
                ================================================= */}

                <div className="course-form-section">

                    <div className="course-section-title">

                        <FaBook />

                        <div>

                            <h2>
                                Course Information
                            </h2>

                            <p>
                                Enter the basic details
                                of the course.
                            </p>

                        </div>

                    </div>


                    <div className="course-form-grid">


                        {/* COURSE CODE */}

                        <div className="course-form-group">

                            <label>
                                Course Code
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="courseCode"
                                placeholder="e.g. CS101"
                                value={
                                    formData.courseCode
                                }
                                onChange={
                                    handleChange
                                }
                                required
                            />

                        </div>


                        {/* COURSE NAME */}

                        <div className="course-form-group">

                            <label>
                                Course Name
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="courseName"
                                placeholder="e.g. Data Structures"
                                value={
                                    formData.courseName
                                }
                                onChange={
                                    handleChange
                                }
                                required
                            />

                        </div>


                        {/* PROGRAMME */}

                        <div className="course-form-group">

                            <label>
                                Programme
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="programme"
                                placeholder="e.g. B.Tech AI & ML"
                                value={
                                    formData.programme
                                }
                                onChange={
                                    handleChange
                                }
                                required
                            />

                        </div>


                        {/* DEPARTMENT */}

                        <div className="course-form-group">

                            <label>
                                Department
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="department"
                                placeholder="e.g. Computer Science"
                                value={
                                    formData.department
                                }
                                onChange={
                                    handleChange
                                }
                                required
                            />

                        </div>


                        {/* DURATION */}

                        <div className="course-form-group">

                            <label>
                                Duration(in Months)
                            </label>

                            <input
                                type="text"
                                name="duration"
                                placeholder="e.g. 6 Months"
                                value={
                                    formData.duration
                                }
                                onChange={
                                    handleChange
                                }
                            />

                        </div>


                        {/* SEMESTER */}

                        <div className="course-form-group">

                            <label>
                                Semester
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


                        {/* CREDITS */}

                        <div className="course-form-group">

                            <label>
                                Credits
                            </label>

                            <input
                                type="number"
                                name="credits"
                                min="0"
                                placeholder="e.g. 4"
                                value={
                                    formData.credits
                                }
                                onChange={
                                    handleChange
                                }
                            />

                        </div>


                        {/* STATUS */}

                        <div className="course-form-group">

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

                </div>


                {/* =================================================
                    DESCRIPTION
                ================================================= */}

                <div className="course-form-section">

                    <div className="course-section-title">

                        <div>

                            <h2>
                                Course Description
                            </h2>

                            <p>
                                Provide a short
                                description of the course.
                            </p>

                        </div>

                    </div>


                    <div className="course-form-group">

                        <label>
                            Description
                        </label>

                        <textarea
                            name="description"
                            rows="6"
                            placeholder="Write a short description about this course..."
                            value={
                                formData.description
                            }
                            onChange={
                                handleChange
                            }
                        />

                    </div>

                </div>


                {/* =================================================
                    ACTIONS
                ================================================= */}

                <div className="course-form-actions">

                    <button
                        type="button"
                        className="course-cancel-btn"
                        onClick={() =>
                            navigate(
                                "/admin/courses"
                            )
                        }
                    >
                        Cancel
                    </button>


                    <button
                        type="submit"
                        className="course-save-btn"
                        disabled={loading}
                    >

                        <FaSave />

                        {loading
                            ? "Saving..."
                            : "Save Course"}

                    </button>

                </div>


            </form>

        </div>

    );

}