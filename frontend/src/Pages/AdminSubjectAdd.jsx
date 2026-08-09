import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaBook,
    FaArrowLeft,
    FaSave
} from "react-icons/fa";

import "./AdminSubjectAdd.css";

export default function AdminSubjectAdd() {

    // =====================================================
    // VALIDATION
    // =====================================================

    // Subject code
    // Example: CS101, AI-201, CSE301
    const validateSubjectCode = (value) => {
        const regex = /^[A-Za-z]{2,6}[A-Za-z0-9-]{1,10}$/;
        return regex.test(value.trim());
    };


    // // Subject / Course / Department names
    // // Allows letters, numbers, spaces, &, -, /, (, ), . and ,
    // const validateText = (value) => {
    //     const regex = /^[A-Za-z0-9\s&().,/+-]+$/;
    //     return regex.test(value.trim());
    // };


    // Prevent values such as "a", "as", "xs"
    const validateName = (value) => {
        const regex = /^[A-Za-z][A-Za-z\s&().,/+-]{2,99}$/;
        return regex.test(value.trim());
    };


    // Semester
    const validateSemester = (value) => {

        const semester = Number(value);

        return (
            Number.isInteger(semester) &&
            semester >= 1 &&
            semester <= 8
        );
    };


    // Credits
    const validateCredits = (value) => {

        const credits = Number(value);

        return (
            Number.isInteger(credits) &&
            credits >= 1 &&
            credits <= 10
        );
    };


    // Description
    const validateDescription = (value) => {

        if (!value.trim()) {
            return true;
        }

        const regex =
            /^[A-Za-z0-9\s&().,/+:'"-]+$/;

        return regex.test(value.trim());
    };

    const navigate = useNavigate();

    const [courses, setCourses] = useState([]);
    const [loadingCourses, setLoadingCourses] = useState(true);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        subjectCode: "",
        subjectName: "",
        course: "",
        department: "",
        semester: "",
        credits: "",
        subjectType: "Theory",
        description: "",
        status: "active"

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

                    alert(
                        data.message ||
                        "Failed to load courses."
                    );

                }

            } catch (err) {

                console.error(
                    "Load Courses Error:",
                    err
                );

            } finally {

                setLoadingCourses(false);

            }

        };

        loadCourses();

    }, []);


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


        // =====================================================
        // REQUIRED FIELDS
        // =====================================================

        if (
            !formData.subjectCode.trim() ||
            !formData.subjectName.trim() ||
            !formData.course.trim() ||
            !formData.department.trim() ||
            !formData.semester ||
            !formData.credits
        ) {

            alert(
                "Please fill all required fields."
            );

            return;
        }


        // =====================================================
        // SUBJECT CODE
        // =====================================================

        if (
            !validateSubjectCode(
                formData.subjectCode
            )
        ) {

            alert(
                "Invalid Subject Code.\n\nExample: CS101, AI-201, CSE301"
            );

            return;
        }


        // =====================================================
        // SUBJECT NAME
        // =====================================================

        if (
            !validateName(
                formData.subjectName
            )
        ) {

            alert(
                "Invalid Subject Name.\n\nPlease enter a proper subject name."
            );

            return;
        }

        // =====================================================
        // DEPARTMENT
        // =====================================================

        if (
            !validateName(
                formData.department
            )
        ) {

            alert(
                "Invalid Department Name."
            );

            return;
        }


        // =====================================================
        // SEMESTER
        // =====================================================

        if (
            !validateSemester(
                formData.semester
            )
        ) {

            alert(
                "Semester must be between 1 and 8."
            );

            return;
        }


        // =====================================================
        // CREDITS
        // =====================================================

        if (
            !validateCredits(
                formData.credits
            )
        ) {

            alert(
                "Credits must be a whole number between 1 and 10."
            );

            return;
        }


        // =====================================================
        // DESCRIPTION
        // =====================================================

        if (
            !validateDescription(
                formData.description
            )
        ) {

            alert(
                "Description contains invalid special characters."
            );

            return;
        }


        // =====================================================
        // SUBMIT
        // =====================================================

        setLoading(true);


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/subjects`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        subjectCode:
                            formData.subjectCode
                                .trim()
                                .toUpperCase(),

                        subjectName:
                            formData.subjectName
                                .trim(),

                        course:
                            formData.course
                                .trim(),

                        department:
                            formData.department
                                .trim(),

                        semester:
                            Number(
                                formData.semester
                            ),

                        credits:
                            Number(
                                formData.credits
                            ),

                        subjectType:
                            formData.subjectType,

                        description:
                            formData.description
                                .trim(),

                        status:
                            formData.status

                    })
                }
            );


            const data =
                await res.json();


            if (data.success) {

                alert(
                    "Subject added successfully!"
                );

                navigate(
                    "/admin/subjects"
                );

            } else {

                alert(
                    data.message ||
                    "Failed to add subject."
                );

            }


        } catch (err) {

            console.error(
                "Add Subject Error:",
                err
            );

            alert(
                "Server Error. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };

    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="admin-subject-add">

            {/* HEADER */}

            <div className="subject-add-header">

                <button
                    className="subject-back-btn"
                    onClick={() =>
                        navigate(
                            "/admin/subjects"
                        )
                    }
                >

                    <FaArrowLeft />

                    Back to Subjects

                </button>


                <div>

                    <h1>

                        <FaBook />

                        Add Subject

                    </h1>

                    <p>
                        Create a new academic subject.
                    </p>

                </div>

            </div>


            {/* FORM */}

            <form
                className="subject-add-card"
                onSubmit={handleSubmit}
            >


                {/* BASIC INFORMATION */}

                <div className="subject-form-section">

                    <h2>
                        Basic Information
                    </h2>

                    <div className="subject-form-grid">


                        {/* SUBJECT CODE */}

                        <div className="subject-field">

                            <label>
                                Subject Code
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="subjectCode"
                                value={formData.subjectCode}
                                onChange={handleChange}
                                maxLength="16"
                                placeholder="Example: CS101"
                            />

                        </div>


                        {/* SUBJECT NAME */}

                        <div className="subject-field">

                            <label>
                                Subject Name
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="subjectName"
                                value={formData.subjectName}
                                onChange={handleChange}
                                maxLength="100"
                                placeholder="Example: Data Structures"
                            />

                        </div>


                        {/* COURSE */}

                        <div className="subject-field">

                            <label>
                                Course
                                <span>*</span>
                            </label>

                            <select
                                name="course"
                                value={
                                    formData.course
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
                                    (course) => (

                                        <option
                                            key={
                                                course._id
                                            }
                                            value={
                                                course.courseName
                                            }
                                        >
                                            {
                                                course.courseName
                                            }
                                        </option>

                                    )
                                )}

                            </select>

                        </div>


                        {/* DEPARTMENT */}

                        <div className="subject-field">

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
                            />

                        </div>

                    </div>

                </div>


                {/* ACADEMIC INFORMATION */}

                <div className="subject-form-section">

                    <h2>
                        Academic Information
                    </h2>

                    <div className="subject-form-grid">


                        {/* SEMESTER */}

                        <div className="subject-field">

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

                                {[1, 2, 3, 4, 5, 6, 7, 8].map(
                                    (semester) => (

                                        <option
                                            key={
                                                semester
                                            }
                                            value={
                                                semester
                                            }
                                        >
                                            Semester{" "}
                                            {semester}
                                        </option>

                                    )
                                )}

                            </select>

                        </div>


                        {/* CREDITS */}

                        <div className="subject-field">

                            <label>
                                Credits
                                <span>*</span>
                            </label>

                            <input
                                type="number"
                                name="credits"
                                value={formData.credits}
                                onChange={handleChange}
                                min="1"
                                max="10"
                                step="1"
                            />

                        </div>


                        {/* TYPE */}

                        <div className="subject-field">

                            <label>
                                Subject Type
                            </label>

                            <select
                                name="subjectType"
                                value={
                                    formData.subjectType
                                }
                                onChange={
                                    handleChange
                                }
                            >

                                <option value="Theory">
                                    Theory
                                </option>

                                <option value="Practical">
                                    Practical
                                </option>

                                <option value="Lab">
                                    Lab
                                </option>

                                <option value="Project">
                                    Project
                                </option>

                                <option value="Elective">
                                    Elective
                                </option>

                            </select>

                        </div>


                        {/* STATUS */}

                        <div className="subject-field">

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


                {/* DESCRIPTION */}

                <div className="subject-form-section">

                    <h2>
                        Description
                    </h2>

                    <div className="subject-field">

                        <label>
                            Subject Description
                        </label>

                        <textarea
                            name="description"
                            rows="5"
                            placeholder="Enter subject description..."
                            value={
                                formData.description
                            }
                            onChange={
                                handleChange
                            }
                        />

                    </div>

                </div>


                {/* ACTIONS */}

                <div className="subject-form-actions">

                    <button
                        type="button"
                        className="subject-cancel-btn"
                        onClick={() =>
                            navigate(
                                "/admin/subjects"
                            )
                        }
                    >
                        Cancel
                    </button>


                    <button
                        type="submit"
                        className="subject-save-btn"
                        disabled={loading}
                    >

                        <FaSave />

                        {loading
                            ? "Adding Subject..."
                            : "Add Subject"}

                    </button>

                </div>

            </form>

        </div>

    );
}