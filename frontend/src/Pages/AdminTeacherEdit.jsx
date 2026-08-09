import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";

import {
    FaArrowLeft,
    FaSave,
    FaUserTie
} from "react-icons/fa";

import "./AdminTeacherEdit.css";


export default function AdminTeacherEdit() {

    const navigate = useNavigate();
    const { userId } = useParams();

    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [teacher, setTeacher] = useState({
        fullName: "",
        gender: "",
        dob: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        qualification: "",
        specialization: "",
        joiningDate: ""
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
    // LOAD TEACHER
    // =====================================

    useEffect(() => {

        const loadTeacher = async () => {

            try {

                const res = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/admin/teachers/${userId}`
                );

                const data = await res.json();

                if (data.success) {

                    setTeacher({
                        fullName: data.teacher.fullName || "",
                        gender: data.teacher.gender || "",
                        dob: data.teacher.dob || "",
                        email: data.teacher.email || "",
                        phone: data.teacher.phone || "",
                        department: data.teacher.department || "",
                        designation: data.teacher.designation || "",
                        qualification: data.teacher.qualification || "",
                        specialization: data.teacher.specialization || "",
                        joiningDate: data.teacher.joiningDate || ""
                    });

                } else {

                    alert(
                        data.message ||
                        "Teacher not found."
                    );

                    navigate("/admin/teachers");

                }

            } catch (err) {

                console.error(
                    "Load Teacher Error:",
                    err
                );

                alert("Server Error");

                navigate("/admin/teachers");

            } finally {

                setLoading(false);

            }

        };


        if (userId) {
            loadTeacher();
        }

    }, [userId, navigate]);


    // =====================================
    // HANDLE CHANGE
    // =====================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setTeacher((prev) => ({
            ...prev,
            [name]: value
        }));

    };


    // =====================================
    // UPDATE TEACHER
    // =====================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!teacher.fullName.trim()) {

            alert("Teacher name is required.");

            return;

        }

        setSaving(true);

        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/admin/teachers/${userId}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(teacher)
                }
            );

            const data = await res.json();

            if (data.success) {

                alert(
                    "Teacher updated successfully."
                );

                navigate(
                    `/admin/teachers/${userId}`
                );

            } else {

                alert(
                    data.message ||
                    "Failed to update teacher."
                );

            }

        } catch (err) {

            console.error(
                "Update Teacher Error:",
                err
            );

            alert("Server Error");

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

                    <Topbar
                        title="Edit Teacher"
                    />

                    <div className="teacher-edit-loading">
                        Loading teacher...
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

                <Topbar
                    title="Edit Teacher"
                />


                {/* =====================================
                    BACK
                ===================================== */}

                <button
                    className="teacher-edit-back"
                    onClick={() =>
                        navigate(
                            `/admin/teachers/${userId}`
                        )
                    }
                >

                    <FaArrowLeft />

                    Back to Teacher

                </button>


                {/* =====================================
                    HEADER
                ===================================== */}

                <div className="teacher-edit-header">

                    <div className="teacher-edit-avatar">
                        <FaUserTie />
                    </div>

                    <div>

                        <h1>
                            Edit Teacher
                        </h1>

                        <p>
                            Update teacher information.
                        </p>

                    </div>

                </div>


                {/* =====================================
                    FORM
                ===================================== */}

                <form
                    className="teacher-edit-card"
                    onSubmit={handleSubmit}
                >


                    {/* =================================
                        PERSONAL INFORMATION
                    ================================= */}

                    <div className="teacher-edit-section">

                        <h2>
                            Personal Information
                        </h2>


                        <div className="teacher-edit-grid">


                            <div className="teacher-edit-field">

                                <label>
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="fullName"
                                    value={teacher.fullName}
                                    onChange={handleChange}
                                    placeholder="Enter full name"
                                    required
                                />

                            </div>


                            <div className="teacher-edit-field">

                                <label>
                                    Gender
                                </label>

                                <select
                                    name="gender"
                                    value={teacher.gender}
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


                            <div className="teacher-edit-field">

                                <label>
                                    Date of Birth
                                </label>

                                <input
                                    type="date"
                                    name="dob"
                                    value={teacher.dob}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="teacher-edit-field">

                                <label>
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={teacher.email}
                                    onChange={handleChange}
                                    placeholder="Enter email"
                                />

                            </div>


                            <div className="teacher-edit-field">

                                <label>
                                    Phone
                                </label>

                                <input
                                    type="text"
                                    name="phone"
                                    value={teacher.phone}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                />

                            </div>

                        </div>

                    </div>


                    {/* =================================
                        PROFESSIONAL INFORMATION
                    ================================= */}

                    <div className="teacher-edit-section">

                        <h2>
                            Professional Information
                        </h2>


                        <div className="teacher-edit-grid">


                            <div className="teacher-edit-field">

                                <label>
                                    Department
                                </label>

                                <input
                                    type="text"
                                    name="department"
                                    value={teacher.department}
                                    onChange={handleChange}
                                    placeholder="Enter department"
                                />

                            </div>


                            <div className="teacher-edit-field">

                                <label>
                                    Designation
                                </label>

                                <input
                                    type="text"
                                    name="designation"
                                    value={teacher.designation}
                                    onChange={handleChange}
                                    placeholder="Enter designation"
                                />

                            </div>


                            <div className="teacher-edit-field">

                                <label>
                                    Qualification
                                </label>

                                <input
                                    type="text"
                                    name="qualification"
                                    value={teacher.qualification}
                                    onChange={handleChange}
                                    placeholder="Enter qualification"
                                />

                            </div>


                            <div className="teacher-edit-field">

                                <label>
                                    Specialization
                                </label>

                                <input
                                    type="text"
                                    name="specialization"
                                    value={teacher.specialization}
                                    onChange={handleChange}
                                    placeholder="Enter specialization"
                                />

                            </div>


                            <div className="teacher-edit-field">

                                <label>
                                    Joining Date
                                </label>

                                <input
                                    type="date"
                                    name="joiningDate"
                                    value={teacher.joiningDate}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>


                    {/* =================================
                        BUTTONS
                    ================================= */}

                    <div className="teacher-edit-actions">

                        <button
                            type="button"
                            className="teacher-cancel-btn"
                            onClick={() =>
                                navigate(
                                    `/admin/teachers/${userId}`
                                )
                            }
                        >
                            Cancel
                        </button>


                        <button
                            type="submit"
                            className="teacher-save-btn"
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