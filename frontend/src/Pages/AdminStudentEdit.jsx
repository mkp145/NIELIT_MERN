import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";
import {
    FaArrowLeft,
    FaSave,
    FaUserGraduate,
    FaBook,
    FaEnvelope
} from "react-icons/fa";

import "./AdminStudentEdit.css";

export default function AdminStudentEdit() {

    const navigate = useNavigate();
    const { userId } = useParams();

    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [form, setForm] = useState({
        fullName: "",
        fatherName: "",
        gender: "",
        dob: "",
        email: "",
        phone: "",
        nationality: "",
        rollNo: "",
        department: "",
        programme: "",
        semester: ""
    });


    // =====================================
    // CHECK ADMIN
    // =====================================

    useEffect(() => {

        const token = localStorage.getItem("Token");
        const role = localStorage.getItem("role");

        if (!token || role !== "admin") {
            navigate("/login");
        }

    }, [navigate]);


    // =====================================
    // LOAD STUDENT
    // =====================================

    useEffect(() => {

        const loadStudent = async () => {

            try {

                const res = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/admin/students/${userId}`
                );

                const data = await res.json();

                if (data.success) {

                    const student = data.student;

                    setForm({
                        fullName: student.fullName || "",
                        fatherName: student.fatherName || "",
                        gender: student.gender || "",
                        dob: student.dob || "",
                        email: student.email || "",
                        phone: student.phone || "",
                        nationality: student.nationality || "",
                        rollNo: student.rollNo || "",
                        department: student.department || "",
                        programme: student.programme || "",
                        semester: student.semester || ""
                    });

                } else {

                    alert(data.message || "Student not found");

                    navigate("/admin/students");

                }

            } catch (err) {

                console.log("Load Student Error:", err);

                alert("Failed to load student.");

            } finally {

                setLoading(false);

            }

        };

        if (userId) {
            loadStudent();
        }

    }, [userId, navigate]);


    // =====================================
    // HANDLE INPUT
    // =====================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value
        }));

    };


    // =====================================
    // UPDATE STUDENT
    // =====================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!form.fullName.trim()) {
            alert("Please enter the student's name.");
            return;
        }

        try {

            setSaving(true);

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/admin/students/${userId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        fullName: form.fullName,
                        email: form.email,
                        phone: form.phone,
                        gender: form.gender,
                        programme: form.programme,
                        semester: form.semester
                            ? Number(form.semester)
                            : "",
                        department: form.department,
                        dob: form.dob
                    })
                }
            );

            const data = await res.json();

            if (data.success) {

                alert("Student updated successfully.");

                navigate(
                    `/admin/students/${userId}`
                );

            } else {

                alert(
                    data.message ||
                    "Failed to update student."
                );

            }

        } catch (err) {

            console.log("Update Student Error:", err);

            alert("Something went wrong while updating.");

        } finally {

            setSaving(false);

        }

    };


    // =====================================
    // LOADING
    // =====================================

    if (loading) {

        return (

            <div className="dashboard-container">

                <Sidebar
                    open={open}
                    setOpen={setOpen}
                />

                <div className="dashboard-content">

                    <Topbar title="Edit Student" />

                    <div className="admin-edit-loading">
                        <h2>Loading student...</h2>
                    </div>

                </div>

            </div>

        );

    }


    return (

        <div
            className={`dashboard-container ${
                open ? "sidebar-open" : ""
            }`}
        >

            <Sidebar
                open={open}
                setOpen={setOpen}
            />


            <div className="dashboard-content">

                <Topbar title="Edit Student" />


                {/* =====================================
                    HEADER
                ===================================== */}

                <div className="admin-edit-header">

                    <div>

                        <button
                            className="admin-back-btn"
                            onClick={() =>
                                navigate(
                                    `/admin/students/${userId}`
                                )
                            }
                        >

                            <FaArrowLeft />

                            Back to Profile

                        </button>

                        <h1>
                            Edit Student
                        </h1>

                        <p>
                            Update student information
                        </p>

                    </div>

                </div>


                {/* =====================================
                    FORM
                ===================================== */}

                <form
                    className="admin-student-form"
                    onSubmit={handleSubmit}
                >


                    {/* =================================
                        PERSONAL INFORMATION
                    ================================= */}

                    <div className="edit-section">

                        <div className="edit-section-heading">

                            <FaUserGraduate />

                            <div>

                                <h2>
                                    Personal Information
                                </h2>

                                <p>
                                    Basic student details
                                </p>

                            </div>

                        </div>


                        <div className="edit-grid">


                            <div className="form-group">

                                <label>
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="fullName"
                                    value={form.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter full name"
                                    required
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Father's Name
                                </label>

                                <input
                                    type="text"
                                    name="fatherName"
                                    value={form.fatherName}
                                    onChange={handleChange}
                                    placeholder="Enter father's name"
                                    disabled
                                />

                                <small>
                                    Father's name is currently read-only.
                                </small>

                            </div>


                            <div className="form-group">

                                <label>
                                    Gender
                                </label>

                                <select
                                    name="gender"
                                    value={form.gender}
                                    onChange={handleChange}
                                >

                                    <option value="">
                                        Select Gender
                                    </option>

                                    <option value="Male">
                                        Male
                                    </option>

                                    <option value="Female">
                                        Female
                                    </option>

                                    <option value="Other">
                                        Other
                                    </option>

                                </select>

                            </div>


                            <div className="form-group">

                                <label>
                                    Date of Birth
                                </label>

                                <input
                                    type="date"
                                    name="dob"
                                    value={form.dob}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Nationality
                                </label>

                                <input
                                    type="text"
                                    name="nationality"
                                    value={form.nationality}
                                    onChange={handleChange}
                                    placeholder="Nationality"
                                    disabled
                                />

                            </div>

                        </div>

                    </div>


                    {/* =================================
                        CONTACT INFORMATION
                    ================================= */}

                    <div className="edit-section">

                        <div className="edit-section-heading">

                            <FaEnvelope />

                            <div>

                                <h2>
                                    Contact Information
                                </h2>

                                <p>
                                    Student contact details
                                </p>

                            </div>

                        </div>


                        <div className="edit-grid">


                            <div className="form-group">

                                <label>
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="student@example.com"
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Phone
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="Phone number"
                                />

                            </div>

                        </div>

                    </div>


                    {/* =================================
                        ACADEMIC INFORMATION
                    ================================= */}

                    <div className="edit-section">

                        <div className="edit-section-heading">

                            <FaBook />

                            <div>

                                <h2>
                                    Academic Information
                                </h2>

                                <p>
                                    Student academic details
                                </p>

                            </div>

                        </div>


                        <div className="edit-grid">


                            <div className="form-group">

                                <label>
                                    Roll Number
                                </label>

                                <input
                                    type="text"
                                    name="rollNo"
                                    value={form.rollNo}
                                    onChange={handleChange}
                                    placeholder="Roll number"
                                    disabled
                                />

                                <small>
                                    Roll number is currently read-only.
                                </small>

                            </div>


                            <div className="form-group">

                                <label>
                                    Department
                                </label>

                                <input
                                    type="text"
                                    name="department"
                                    value={form.department}
                                    onChange={handleChange}
                                    placeholder="Department"
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Programme
                                </label>

                                <input
                                    type="text"
                                    name="programme"
                                    value={form.programme}
                                    onChange={handleChange}
                                    placeholder="Programme"
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Semester
                                </label>

                                <select
                                    name="semester"
                                    value={form.semester}
                                    onChange={handleChange}
                                >

                                    <option value="">
                                        Select Semester
                                    </option>

                                    <option value="1">
                                        Semester 1
                                    </option>

                                    <option value="2">
                                        Semester 2
                                    </option>

                                    <option value="3">
                                        Semester 3
                                    </option>

                                    <option value="4">
                                        Semester 4
                                    </option>

                                    <option value="5">
                                        Semester 5
                                    </option>

                                    <option value="6">
                                        Semester 6
                                    </option>

                                    <option value="7">
                                        Semester 7
                                    </option>

                                    <option value="8">
                                        Semester 8
                                    </option>

                                </select>

                            </div>

                        </div>

                    </div>


                    {/* =================================
                        ACTIONS
                    ================================= */}

                    <div className="edit-actions">

                        <button
                            type="button"
                            className="cancel-edit-btn"
                            onClick={() =>
                                navigate(
                                    `/admin/students/${userId}`
                                )
                            }
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            className="save-student-btn"
                            disabled={saving}
                        >

                            <FaSave />

                            {saving
                                ? "Saving..."
                                : "Save Changes"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}