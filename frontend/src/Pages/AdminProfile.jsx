import { useEffect, useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
    FaUserShield,
    FaEnvelope,
    FaPhone,
    FaIdBadge,
    FaEdit,
    FaLock,
    FaSignOutAlt,
    FaCamera,
    FaSave,
    FaTimes,
    FaBuilding,
    FaBriefcase,
    FaGraduationCap,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaSpinner
} from "react-icons/fa";

import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";

import "./AdminProfile.css";


// =====================================================
// API URL
// =====================================================

const API_URL = `${process.env.REACT_APP_API_URL}`;


// =====================================================
// ADMIN PROFILE
// =====================================================

export default function AdminProfile() {

    const navigate = useNavigate();

    const fileInputRef = useRef(null);


    // =================================================
    // SIDEBAR
    // =================================================

    const [open, setOpen] =
        useState(false);


    // =================================================
    // LOADING
    // =================================================

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);

    const [uploading, setUploading] =
        useState(false);


    // =================================================
    // EDIT MODE
    // =================================================

    const [editMode, setEditMode] =
        useState(false);


    // =================================================
    // ADMIN DATA
    // =================================================

    const [admin, setAdmin] = useState({

        userId: "",

        fullName: "",

        email: "",

        phone: "",

        role: "admin",

        profileImage: "",

        department: "",

        designation: "",

        qualification: "",

        joiningDate: "",

        address: "",

        status: "active"

    });


    // =================================================
    // EDIT DATA
    // =================================================

    const [editData, setEditData] =
        useState({

            fullName: "",

            email: "",

            phone: "",

            department: "",

            designation: "",

            qualification: "",

            address: ""

        });


    // =================================================
    // LOAD ADMIN PROFILE
    // =================================================

    useEffect(() => {

        const token =
            localStorage.getItem("Token");

        const role =
            localStorage.getItem("role");

        const userId =
            localStorage.getItem("userId");


        // =============================================
        // AUTH CHECK
        // =============================================

        if (!token || role !== "admin") {

            navigate("/login");

            return;

        }


        // =============================================
        // LOAD PROFILE
        // =============================================

        const loadAdminProfile =
            async () => {

                try {

                    setLoading(true);


                    const response =
                        await fetch(
                            `${API_URL}/api/admin/profile/${userId}`,
                            {
                                method: "GET",

                                headers: {

                                    Authorization:
                                        `Bearer ${token}`

                                }

                            }
                        );


                    const data =
                        await response.json();


                    if (!response.ok) {

                        throw new Error(
                            data.message ||
                            "Failed to load admin profile"
                        );

                    }


                    if (
                        data.success &&
                        data.admin
                    ) {

                        setAdmin(
                            data.admin
                        );


                        setEditData({

                            fullName:
                                data.admin.fullName ||
                                "",

                            email:
                                data.admin.email ||
                                "",

                            phone:
                                data.admin.phone ||
                                "",

                            department:
                                data.admin.department ||
                                "",

                            designation:
                                data.admin.designation ||
                                "",

                            qualification:
                                data.admin.qualification ||
                                "",

                            address:
                                data.admin.address ||
                                ""

                        });

                    }


                } catch (error) {

                    console.error(
                        "Load Admin Profile Error:",
                        error
                    );


                    // =================================
                    // FALLBACK TO LOCAL STORAGE
                    // =================================

                    setAdmin({

                        userId:
                            userId || "A001",

                        fullName:
                            localStorage.getItem(
                                "fullName"
                            ) ||
                            "Administrator",

                        email:
                            localStorage.getItem(
                                "email"
                            ) ||
                            "-",

                        phone:
                            localStorage.getItem(
                                "phone"
                            ) ||
                            "-",

                        role: "admin",

                        profileImage: "",

                        department:
                            "Administration",

                        designation:
                            "System Administrator",

                        qualification:
                            "",

                        joiningDate:
                            "",

                        address:
                            "",

                        status:
                            "active"

                    });

                } finally {

                    setLoading(false);

                }

            };


        loadAdminProfile();


    }, [navigate]);


    // =====================================================
    // IMAGE URL
    // =====================================================

    const getImageUrl = () => {

        if (
            !admin.profileImage
        ) {

            return "";

        }


        // Cloudinary URL

        if (
            admin.profileImage.startsWith(
                "http://"
            ) ||
            admin.profileImage.startsWith(
                "https://"
            )
        ) {

            return admin.profileImage;

        }


        // Old local image path

        return `${API_URL}${admin.profileImage}`;

    };


    // =====================================================
    // START EDIT
    // =====================================================

    const handleEdit = () => {

        setEditData({

            fullName:
                admin.fullName || "",

            email:
                admin.email || "",

            phone:
                admin.phone || "",

            department:
                admin.department || "",

            designation:
                admin.designation || "",

            qualification:
                admin.qualification || "",

            address:
                admin.address || ""

        });


        setEditMode(true);

    };


    // =====================================================
    // CANCEL EDIT
    // =====================================================

    const handleCancelEdit = () => {

        setEditData({

            fullName:
                admin.fullName || "",

            email:
                admin.email || "",

            phone:
                admin.phone || "",

            department:
                admin.department || "",

            designation:
                admin.designation || "",

            qualification:
                admin.qualification || "",

            address:
                admin.address || ""

        });


        setEditMode(false);

    };


    // =====================================================
    // HANDLE INPUT
    // =====================================================

    const handleInputChange = (e) => {

        const {
            name,
            value
        } = e.target;


        setEditData(
            (previous) => ({

                ...previous,

                [name]: value

            })
        );

    };


    // =====================================================
    // SAVE PROFILE INFORMATION
    // =====================================================

    const handleSaveProfile = async () => {

        try {

            setSaving(true);


            const token =
                localStorage.getItem("Token");

            const userId =
                admin.userId;


            const response =
                await fetch(
                    `${API_URL}/api/admin/profile/${userId}`,
                    {

                        method: "PUT",

                        headers: {

                            "Content-Type":
                                "application/json",

                            Authorization:
                                `Bearer ${token}`

                        },

                        body:
                            JSON.stringify(
                                editData
                            )

                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Failed to update profile"
                );

            }


            if (
                data.success &&
                data.admin
            ) {

                setAdmin(
                    data.admin
                );


                localStorage.setItem(
                    "fullName",
                    data.admin.fullName || ""
                );


                localStorage.setItem(
                    "email",
                    data.admin.email || ""
                );


                localStorage.setItem(
                    "phone",
                    data.admin.phone || ""
                );


                setEditMode(false);


                alert(
                    "Profile updated successfully"
                );

            }


        } catch (error) {

            console.error(
                "Save Profile Error:",
                error
            );


            alert(
                error.message ||
                "Unable to update profile"
            );

        } finally {

            setSaving(false);

        }

    };


    // =====================================================
    // OPEN IMAGE SELECTOR
    // =====================================================

    const handleChooseImage = () => {

        if (
            fileInputRef.current
        ) {

            fileInputRef.current.click();

        }

    };


    // =====================================================
    // UPLOAD PROFILE IMAGE
    // =====================================================

    const handleImageUpload = async (e) => {

        const file =
            e.target.files?.[0];


        if (!file) {

            return;

        }


        // =============================================
        // FILE TYPE
        // =============================================

        const allowedTypes = [

            "image/jpeg",

            "image/jpg",

            "image/png",

            "image/webp"

        ];


        if (
            !allowedTypes.includes(
                file.type
            )
        ) {

            alert(
                "Please select JPG, JPEG, PNG or WEBP image."
            );


            e.target.value = "";

            return;

        }


        // =============================================
        // FILE SIZE
        // =============================================

        if (
            file.size >
            2 * 1024 * 1024
        ) {

            alert(
                "Image size must be less than 2 MB."
            );


            e.target.value = "";

            return;

        }


        try {

            setUploading(true);


            const token =
                localStorage.getItem("Token");


            const formData =
                new FormData();


            // IMPORTANT:
            // This must match:
            // uploadAdminProfile.single("profileImage")

            formData.append(
                "profileImage",
                file
            );


            const response =
                await fetch(
                    `${API_URL}/api/admin/profile/${admin.userId}`,
                    {

                        method: "PUT",

                        headers: {

                            Authorization:
                                `Bearer ${token}`

                        },

                        body:
                            formData

                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Failed to upload profile picture"
                );

            }


            if (
                data.success &&
                data.admin
            ) {

                setAdmin(
                    data.admin
                );


                alert(
                    "Profile picture updated successfully!"
                );

            }


        } catch (error) {

            console.error(
                "Profile Image Upload Error:",
                error
            );


            alert(
                error.message ||
                "Unable to upload profile picture."
            );

        } finally {

            setUploading(false);


            // Allow selecting the same image again

            e.target.value = "";

        }

    };


    // =====================================================
    // LOGOUT
    // =====================================================

    const handleLogout = () => {

        localStorage.removeItem(
            "Token"
        );

        localStorage.removeItem(
            "role"
        );

        localStorage.removeItem(
            "userId"
        );

        localStorage.removeItem(
            "fullName"
        );

        localStorage.removeItem(
            "email"
        );

        localStorage.removeItem(
            "phone"
        );


        navigate("/login");

    };


    // =====================================================
    // FORMAT DATE
    // =====================================================

    const formatDate = (date) => {

        if (!date) {

            return "-";

        }


        const parsedDate =
            new Date(date);


        if (
            Number.isNaN(
                parsedDate.getTime()
            )
        ) {

            return date;

        }


        return parsedDate.toLocaleDateString(
            "en-IN",
            {

                day: "2-digit",

                month: "short",

                year: "numeric"

            }
        );

    };


    // =====================================================
    // LOADING SCREEN
    // =====================================================

    if (loading) {

        return (

            <div
                className={
                    `dashboard-container ${
                        open
                            ? "sidebar-open"
                            : ""
                    }`
                }
            >

                <Sidebar
                    open={open}
                    setOpen={setOpen}
                />


                <div
                    className="dashboard-content"
                >

                    <Topbar
                        title="Admin Profile"
                    />


                    <div
                        className="admin-profile-loading"
                    >

                        <FaSpinner
                            className="admin-loading-spinner"
                        />

                        <p>
                            Loading admin profile...
                        </p>

                    </div>

                </div>

            </div>

        );

    }


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div
            className={
                `dashboard-container ${
                    open
                        ? "sidebar-open"
                        : ""
                }`
            }
        >

            {/* =========================================
                SIDEBAR
            ========================================= */}

            <Sidebar
                open={open}
                setOpen={setOpen}
            />


            {/* =========================================
                CONTENT
            ========================================= */}

            <div
                className="dashboard-content"
            >

                <Topbar
                    title="Admin Profile"
                />


                <div
                    className="admin-profile-page"
                >


                    {/* =================================
                        PROFILE CARD
                    ================================= */}

                    <div
                        className="admin-profile-card"
                    >


                        {/* =================================
                            PROFILE HEADER
                        ================================= */}

                        <div
                            className="admin-profile-top"
                        >


                            {/* =============================
                                AVATAR
                            ============================= */}

                            <div
                                className="admin-profile-avatar-wrapper"
                            >

                                <div
                                    className="admin-profile-avatar"
                                >

                                    {getImageUrl() ? (

                                        <img
                                            src={
                                                getImageUrl()
                                            }
                                            alt={
                                                admin.fullName ||
                                                "Admin"
                                            }

                                            onError={(
                                                e
                                            ) => {

                                                e.currentTarget.style.display =
                                                    "none";

                                            }}
                                        />

                                    ) : (

                                        <FaUserShield />

                                    )}

                                </div>


                                {/* =========================
                                    CAMERA BUTTON
                                ========================= */}

                                <button
                                    type="button"

                                    className={
                                        "admin-profile-camera"
                                    }

                                    onClick={
                                        handleChooseImage
                                    }

                                    disabled={
                                        uploading
                                    }

                                    title={
                                        "Change profile picture"
                                    }
                                >

                                    {uploading ? (

                                        <FaSpinner
                                            className={
                                                "admin-loading-spinner"
                                            }
                                        />

                                    ) : (

                                        <FaCamera />

                                    )}

                                </button>


                                {/* =========================
                                    FILE INPUT
                                ========================= */}

                                <input
                                    ref={
                                        fileInputRef
                                    }

                                    type="file"

                                    accept={
                                        "image/jpeg,image/jpg,image/png,image/webp"
                                    }

                                    style={{
                                        display:
                                            "none"
                                    }}

                                    onChange={
                                        handleImageUpload
                                    }
                                />

                            </div>


                            {/* =================================
                                NAME
                            ================================= */}

                            <div
                                className="admin-profile-name"
                            >

                                <h2>
                                    {
                                        admin.fullName ||
                                        "Administrator"
                                    }
                                </h2>

                                <span>
                                    {
                                        admin.designation ||
                                        "Administrator"
                                    }
                                </span>

                            </div>


                            {/* =================================
                                ACTIONS
                            ================================= */}

                            <div
                                className="admin-profile-actions"
                            >

                                {!editMode ? (

                                    <button
                                        type="button"

                                        className={
                                            "admin-profile-edit"
                                        }

                                        onClick={
                                            handleEdit
                                        }
                                    >

                                        <FaEdit />

                                        Edit Profile

                                    </button>

                                ) : (

                                    <div
                                        className={
                                            "admin-edit-actions"
                                        }
                                    >

                                        <button
                                            type="button"

                                            className={
                                                "admin-profile-save"
                                            }

                                            onClick={
                                                handleSaveProfile
                                            }

                                            disabled={
                                                saving
                                            }
                                        >

                                            {saving ? (

                                                <FaSpinner
                                                    className={
                                                        "admin-loading-spinner"
                                                    }
                                                />

                                            ) : (

                                                <FaSave />

                                            )}

                                            {saving
                                                ? "Saving..."
                                                : "Save"
                                            }

                                        </button>


                                        <button
                                            type="button"

                                            className={
                                                "admin-profile-cancel"
                                            }

                                            onClick={
                                                handleCancelEdit
                                            }

                                            disabled={
                                                saving
                                            }
                                        >

                                            <FaTimes />

                                            Cancel

                                        </button>

                                    </div>

                                )}

                            </div>

                        </div>


                        {/* =================================
                            ACCOUNT INFORMATION
                        ================================= */}

                        <div
                            className={
                                "admin-profile-section"
                            }
                        >

                            <h3>
                                Account Information
                            </h3>


                            <div
                                className={
                                    "admin-profile-grid"
                                }
                            >


                                {/* =============================
                                    USER ID
                                ============================= */}

                                <div
                                    className={
                                        "admin-profile-item"
                                    }
                                >

                                    <div
                                        className={
                                            "admin-profile-item-icon"
                                        }
                                    >

                                        <FaIdBadge />

                                    </div>


                                    <div>

                                        <span>
                                            User ID
                                        </span>

                                        <strong>
                                            {
                                                admin.userId ||
                                                "-"
                                            }
                                        </strong>

                                    </div>

                                </div>


                                {/* =============================
                                    EMAIL
                                ============================= */}

                                <div
                                    className={
                                        "admin-profile-item"
                                    }
                                >

                                    <div
                                        className={
                                            "admin-profile-item-icon"
                                        }
                                    >

                                        <FaEnvelope />

                                    </div>


                                    <div>

                                        <span>
                                            Email
                                        </span>

                                        {editMode ? (

                                            <input
                                                type="email"

                                                name="email"

                                                value={
                                                    editData.email
                                                }

                                                onChange={
                                                    handleInputChange
                                                }

                                                className={
                                                    "admin-profile-input"
                                                }
                                            />

                                        ) : (

                                            <strong>
                                                {
                                                    admin.email ||
                                                    "-"
                                                }
                                            </strong>

                                        )}

                                    </div>

                                </div>


                                {/* =============================
                                    PHONE
                                ============================= */}

                                <div
                                    className={
                                        "admin-profile-item"
                                    }
                                >

                                    <div
                                        className={
                                            "admin-profile-item-icon"
                                        }
                                    >

                                        <FaPhone />

                                    </div>


                                    <div>

                                        <span>
                                            Phone
                                        </span>

                                        {editMode ? (

                                            <input
                                                type="tel"

                                                name="phone"

                                                value={
                                                    editData.phone
                                                }

                                                onChange={
                                                    handleInputChange
                                                }

                                                className={
                                                    "admin-profile-input"
                                                }
                                            />

                                        ) : (

                                            <strong>
                                                {
                                                    admin.phone ||
                                                    "-"
                                                }
                                            </strong>

                                        )}

                                    </div>

                                </div>


                                {/* =============================
                                    ROLE
                                ============================= */}

                                <div
                                    className={
                                        "admin-profile-item"
                                    }
                                >

                                    <div
                                        className={
                                            "admin-profile-item-icon"
                                        }
                                    >

                                        <FaUserShield />

                                    </div>


                                    <div>

                                        <span>
                                            Role
                                        </span>

                                        <strong>
                                            Administrator
                                        </strong>

                                    </div>

                                </div>


                                {/* =============================
                                    FULL NAME
                                ============================= */}

                                <div
                                    className={
                                        "admin-profile-item"
                                    }
                                >

                                    <div
                                        className={
                                            "admin-profile-item-icon"
                                        }
                                    >

                                        <FaUserShield />

                                    </div>


                                    <div>

                                        <span>
                                            Full Name
                                        </span>

                                        {editMode ? (

                                            <input
                                                type="text"

                                                name="fullName"

                                                value={
                                                    editData.fullName
                                                }

                                                onChange={
                                                    handleInputChange
                                                }

                                                className={
                                                    "admin-profile-input"
                                                }
                                            />

                                        ) : (

                                            <strong>
                                                {
                                                    admin.fullName ||
                                                    "-"
                                                }
                                            </strong>

                                        )}

                                    </div>

                                </div>


                                {/* =============================
                                    DEPARTMENT
                                ============================= */}

                                <div
                                    className={
                                        "admin-profile-item"
                                    }
                                >

                                    <div
                                        className={
                                            "admin-profile-item-icon"
                                        }
                                    >

                                        <FaBuilding />

                                    </div>


                                    <div>

                                        <span>
                                            Department
                                        </span>

                                        {editMode ? (

                                            <input
                                                type="text"

                                                name="department"

                                                value={
                                                    editData.department
                                                }

                                                onChange={
                                                    handleInputChange
                                                }

                                                className={
                                                    "admin-profile-input"
                                                }
                                            />

                                        ) : (

                                            <strong>
                                                {
                                                    admin.department ||
                                                    "-"
                                                }
                                            </strong>

                                        )}

                                    </div>

                                </div>


                                {/* =============================
                                    DESIGNATION
                                ============================= */}

                                <div
                                    className={
                                        "admin-profile-item"
                                    }
                                >

                                    <div
                                        className={
                                            "admin-profile-item-icon"
                                        }
                                    >

                                        <FaBriefcase />

                                    </div>


                                    <div>

                                        <span>
                                            Designation
                                        </span>

                                        {editMode ? (

                                            <input
                                                type="text"

                                                name="designation"

                                                value={
                                                    editData.designation
                                                }

                                                onChange={
                                                    handleInputChange
                                                }

                                                className={
                                                    "admin-profile-input"
                                                }
                                            />

                                        ) : (

                                            <strong>
                                                {
                                                    admin.designation ||
                                                    "-"
                                                }
                                            </strong>

                                        )}

                                    </div>

                                </div>


                                {/* =============================
                                    QUALIFICATION
                                ============================= */}

                                <div
                                    className={
                                        "admin-profile-item"
                                    }
                                >

                                    <div
                                        className={
                                            "admin-profile-item-icon"
                                        }
                                    >

                                        <FaGraduationCap />

                                    </div>


                                    <div>

                                        <span>
                                            Qualification
                                        </span>

                                        {editMode ? (

                                            <input
                                                type="text"

                                                name="qualification"

                                                value={
                                                    editData.qualification
                                                }

                                                onChange={
                                                    handleInputChange
                                                }

                                                className={
                                                    "admin-profile-input"
                                                }
                                            />

                                        ) : (

                                            <strong>
                                                {
                                                    admin.qualification ||
                                                    "-"
                                                }
                                            </strong>

                                        )}

                                    </div>

                                </div>


                                {/* =============================
                                    JOINING DATE
                                ============================= */}

                                <div
                                    className={
                                        "admin-profile-item"
                                    }
                                >

                                    <div
                                        className={
                                            "admin-profile-item-icon"
                                        }
                                    >

                                        <FaCalendarAlt />

                                    </div>


                                    <div>

                                        <span>
                                            Joining Date
                                        </span>

                                        <strong>
                                            {
                                                formatDate(
                                                    admin.joiningDate
                                                )
                                            }
                                        </strong>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* =================================
                            ADDRESS
                        ================================= */}

                        <div
                            className={
                                "admin-profile-section"
                            }
                        >

                            <h3>
                                Address
                            </h3>


                            <div
                                className={
                                    "admin-address-box"
                                }
                            >

                                <div
                                    className={
                                        "admin-profile-item-icon"
                                    }
                                >

                                    <FaMapMarkerAlt />

                                </div>


                                {editMode ? (

                                    <textarea
                                        name="address"

                                        value={
                                            editData.address
                                        }

                                        onChange={
                                            handleInputChange
                                        }

                                        className={
                                            "admin-profile-textarea"
                                        }

                                        rows="3"

                                        placeholder={
                                            "Enter address"
                                        }
                                    />

                                ) : (

                                    <span>
                                        {
                                            admin.address ||
                                            "No address provided"
                                        }
                                    </span>

                                )}

                            </div>

                        </div>


                        {/* =================================
                            SECURITY
                        ================================= */}

                        <div
                            className={
                                "admin-profile-section"
                            }
                        >

                            <h3>
                                Security
                            </h3>


                            <div
                                className={
                                    "admin-security-row"
                                }
                            >

                                <div
                                    className={
                                        "admin-security-info"
                                    }
                                >

                                    <div
                                        className={
                                            "admin-security-icon"
                                        }
                                    >

                                        <FaLock />

                                    </div>


                                    <div>

                                        <strong>
                                            Password
                                        </strong>

                                        <span>
                                            Keep your account secure
                                            with a strong password.
                                        </span>

                                    </div>

                                </div>


                                <Link
                                    to="/login/forgot-password"
                                >

                                    <button
                                        type="button"

                                        className={
                                            "admin-password-btn"
                                        }
                                    >

                                        Change Password

                                    </button>

                                </Link>

                            </div>

                        </div>


                        {/* =================================
                            FOOTER
                        ================================= */}

                        <div
                            className={
                                "admin-profile-footer"
                            }
                        >

                            <button
                                type="button"

                                className={
                                    "admin-profile-logout"
                                }

                                onClick={
                                    handleLogout
                                }
                            >

                                <FaSignOutAlt />

                                Logout

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}