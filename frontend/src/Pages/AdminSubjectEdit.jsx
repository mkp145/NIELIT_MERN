import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FaBook,
    FaArrowLeft,
    FaSave
} from "react-icons/fa";
import "./AdminSubjectEdit.css";

export default function AdminSubjectEdit() {

    const { subjectId } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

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
    // VALIDATION
    // =====================================================

    const validateText = (value) => {

        const regex =
            /^[A-Za-z0-9\s&().,/+-]+$/;

        return regex.test(value);

    };


    // =====================================================
    // LOAD SUBJECT
    // =====================================================

    useEffect(() => {

        const loadSubject = async () => {

            try {

                const res = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/subjects/${subjectId}`
                );

                const data = await res.json();

                if (!data.success) {

                    alert(
                        data.message ||
                        "Subject not found."
                    );

                    navigate("/admin/subjects");

                    return;

                }

                const subject = data.subject;

                setFormData({

                    subjectCode:
                        subject.subjectCode || "",

                    subjectName:
                        subject.subjectName || "",

                    course:
                        subject.course || "",

                    department:
                        subject.department || "",

                    semester:
                        subject.semester || "",

                    credits:
                        subject.credits || "",

                    subjectType:
                        subject.subjectType ||
                        "Theory",

                    description:
                        subject.description || "",

                    status:
                        subject.status ||
                        "active"

                });

            } catch (err) {

                console.error(
                    "Load Subject Error:",
                    err
                );

                alert(
                    "Server Error. Unable to load subject."
                );

                navigate("/admin/subjects");

            } finally {

                setLoading(false);

            }

        };

        loadSubject();

    }, [subjectId, navigate]);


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


        // =================================================
        // REQUIRED
        // =================================================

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


        // =================================================
        // TEXT VALIDATION
        // =================================================

        const fields = [

            {
                label: "Subject Code",
                value: formData.subjectCode
            },

            {
                label: "Subject Name",
                value: formData.subjectName
            },

            {
                label: "Course",
                value: formData.course
            },

            {
                label: "Department",
                value: formData.department
            },

            {
                label: "Description",
                value: formData.description
            }

        ];


        for (const field of fields) {

            if (
                field.value.trim() &&
                !validateText(
                    field.value.trim()
                )
            ) {

                alert(
                    `${field.label} contains invalid special characters.\n\nAllowed characters: letters, numbers, spaces, &, -, /, (, ), . and ,`
                );

                return;

            }

        }


        // =================================================
        // SEMESTER
        // =================================================

        const semester =
            Number(formData.semester);

        if (
            semester < 1 ||
            semester > 8
        ) {

            alert(
                "Semester must be between 1 and 8."
            );

            return;

        }


        // =================================================
        // CREDITS
        // =================================================

        const credits =
            Number(formData.credits);

        if (
            credits <= 0 ||
            credits > 20
        ) {

            alert(
                "Credits must be between 1 and 20."
            );

            return;

        }


        // =================================================
        // UPDATE
        // =================================================

        setSaving(true);

        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/subjects/${subjectId}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        ...formData,

                        semester,
                        credits

                    })
                }
            );


            const data =
                await res.json();


            if (data.success) {

                alert(
                    "Subject updated successfully!"
                );

                navigate(
                    `/admin/subjects/${subjectId}`
                );

            } else {

                alert(
                    data.message ||
                    "Failed to update subject."
                );

            }

        } catch (err) {

            console.error(
                "Update Subject Error:",
                err
            );

            alert(
                "Server Error. Please try again."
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

            <div className="admin-subject-edit">

                <div className="subject-edit-loading">

                    <FaBook />

                    <p>
                        Loading subject...
                    </p>

                </div>

            </div>

        );

    }


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="admin-subject-edit">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="subject-edit-header">

                <button
                    className="subject-edit-back"
                    type="button"
                    onClick={() =>
                        navigate(
                            `/admin/subjects/${subjectId}`
                        )
                    }
                >

                    <FaArrowLeft />

                    Back to Subject

                </button>


                <div className="subject-edit-title">

                    <div className="subject-edit-icon">

                        <FaBook />

                    </div>

                    <div>

                        <h1>
                            Edit Subject
                        </h1>

                        <p>
                            Update subject information
                        </p>

                    </div>

                </div>

            </div>


            {/* =================================================
                FORM
            ================================================= */}

            <form
                className="subject-edit-card"
                onSubmit={handleSubmit}
            >


                {/* BASIC INFORMATION */}

                <div className="subject-edit-section">

                    <h2>
                        Basic Information
                    </h2>


                    <div className="subject-edit-grid">


                        {/* SUBJECT CODE */}

                        <div className="subject-edit-field">

                            <label>
                                Subject Code
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="subjectCode"
                                value={
                                    formData.subjectCode
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="e.g. CS101"
                            />

                        </div>


                        {/* SUBJECT NAME */}

                        <div className="subject-edit-field">

                            <label>
                                Subject Name
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="subjectName"
                                value={
                                    formData.subjectName
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="e.g. Data Structures"
                            />

                        </div>


                        {/* COURSE */}

                        <div className="subject-edit-field">

                            <label>
                                Course
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="course"
                                value={
                                    formData.course
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Course name"
                            />

                        </div>


                        {/* DEPARTMENT */}

                        <div className="subject-edit-field">

                            <label>
                                Department
                                <span>*</span>
                            </label>

                            <input
                                type="text"
                                name="department"
                                value={
                                    formData.department
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Department"
                            />

                        </div>

                    </div>

                </div>


                {/* ACADEMIC INFORMATION */}

                <div className="subject-edit-section">

                    <h2>
                        Academic Information
                    </h2>


                    <div className="subject-edit-grid">


                        {/* SEMESTER */}

                        <div className="subject-edit-field">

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

                                {[1,2,3,4,5,6,7,8].map(
                                    (semester) => (

                                        <option
                                            key={semester}
                                            value={semester}
                                        >
                                            Semester {semester}
                                        </option>

                                    )
                                )}

                            </select>

                        </div>


                        {/* CREDITS */}

                        <div className="subject-edit-field">

                            <label>
                                Credits
                                <span>*</span>
                            </label>

                            <input
                                type="number"
                                name="credits"
                                min="1"
                                max="20"
                                value={
                                    formData.credits
                                }
                                onChange={
                                    handleChange
                                }
                            />

                        </div>


                        {/* TYPE */}

                        <div className="subject-edit-field">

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

                        <div className="subject-edit-field">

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

                <div className="subject-edit-section">

                    <h2>
                        Description
                    </h2>

                    <div className="subject-edit-field">

                        <label>
                            Subject Description
                        </label>

                        <textarea
                            name="description"
                            rows="6"
                            value={
                                formData.description
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="Enter subject description..."
                        />

                    </div>

                </div>


                {/* ACTIONS */}

                <div className="subject-edit-actions">

                    <button
                        type="button"
                        className="subject-edit-cancel"
                        onClick={() =>
                            navigate(
                                `/admin/subjects/${subjectId}`
                            )
                        }
                    >
                        Cancel
                    </button>


                    <button
                        type="submit"
                        className="subject-edit-save"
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

    );
}