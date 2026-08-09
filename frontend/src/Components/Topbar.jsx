import "../Pages/Dashboard.css";

import {
    useState,
    useEffect
} from "react";

import {
    useNavigate
} from "react-router-dom";

import {
    FaBell,
    FaBullhorn,
    FaBook,
    FaMoneyBillWave
} from "react-icons/fa";


// =====================================================
// API URL
// =====================================================

const API_URL = "https://nielit-mern.onrender.com";


// =====================================================
// TOPBAR
// =====================================================

export default function Topbar({
    student,
    teacher,
    admin,
    title = "Dashboard"
}) {

    const navigate = useNavigate();


    // =================================================
    // NOTIFICATIONS
    // =================================================

    const [
        showNotifications,
        setShowNotifications
    ] = useState(false);


    const [
        notifications,
        setNotifications
    ] = useState([]);


    // =================================================
    // ADMIN / USER STATE
    // =================================================

    const [
        fetchedAdmin,
        setFetchedAdmin
    ] = useState(null);


    // =================================================
    // CURRENT USER
    // =================================================

    const user =
        student ||
        teacher ||
        admin ||
        fetchedAdmin;


    // =================================================
    // ROLE
    // =================================================

    const role =
        user?.role ||
        localStorage.getItem("role") ||
        "";


    // =================================================
    // USER ID
    // =================================================

    const userId =
        user?.userId ||
        user?.id ||
        localStorage.getItem("userId");


    // =================================================
    // FETCH ADMIN PROFILE
    // =================================================

    useEffect(() => {

        const loadAdminProfile = async () => {

            // Only fetch for admin

            if (role !== "admin") {

                return;

            }


            if (!userId) {

                console.log(
                    "Topbar: Admin userId not found"
                );

                return;

            }


            try {

                const token =
                    localStorage.getItem("Token");


                if (!token) {

                    return;

                }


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


                console.log(
                    "Topbar Admin Profile:",
                    data
                );


                if (
                    response.ok &&
                    data.success &&
                    data.admin
                ) {

                    setFetchedAdmin(
                        data.admin
                    );

                } else {

                    console.log(
                        "Unable to load admin profile:",
                        data.message
                    );

                }

            } catch (error) {

                console.error(
                    "Topbar Admin Fetch Error:",
                    error
                );

            }

        };


        loadAdminProfile();


    }, [role, userId]);


    // =================================================
    // REFRESH ADMIN PROFILE EVENT
    // =================================================

    useEffect(() => {

        const refreshAdminProfile =
            async () => {

                if (role !== "admin") {

                    return;

                }


                if (!userId) {

                    return;

                }


                try {

                    const token =
                        localStorage.getItem(
                            "Token"
                        );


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


                    if (
                        response.ok &&
                        data.success &&
                        data.admin
                    ) {

                        setFetchedAdmin(
                            data.admin
                        );

                    }

                } catch (error) {

                    console.error(
                        "Topbar Refresh Error:",
                        error
                    );

                }

            };


        window.addEventListener(
            "adminProfileUpdated",
            refreshAdminProfile
        );


        return () => {

            window.removeEventListener(
                "adminProfileUpdated",
                refreshAdminProfile
            );

        };

    }, [role, userId]);


    // =====================================================
    // PROFILE IMAGE
    // =====================================================

    const profileImage =
        user?.profileImage ||
        user?.profilePic ||
        user?.profilePhoto ||
        user?.photo ||
        user?.image ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(
            user?.fullName || "User"
        )}&background=04547c&color=ffffff&size=220`;


    // =====================================================
    // DISPLAY NAME
    // =====================================================

    const displayName =
        user?.fullName ||
        localStorage.getItem("fullName") ||
        "User";


    // =====================================================
    // DESIGNATION
    // =====================================================

    let designation = "User";


    if (role === "admin") {

        designation =
            user?.designation ||
            "Administrator";

    }

    else if (role === "teacher") {

        designation =
            user?.designation ||
            "Teacher";

    }

    else if (role === "student") {

        designation =
            "Student";

    }

    else {

        designation =
            user?.designation ||
            user?.role ||
            "User";

    }


    // =====================================================
    // LOAD NOTIFICATIONS
    // =====================================================

    useEffect(() => {

        if (!userId) {

            return;

        }


        fetch(
            `${API_URL}/api/notifications/${userId}`
        )

            .then((res) => {

                if (!res.ok) {

                    throw new Error(
                        "Failed to fetch notifications"
                    );

                }

                return res.json();

            })

            .then((data) => {

                console.log(
                    "Notifications:",
                    data
                );


                setNotifications(
                    Array.isArray(data)
                        ? data
                        : []
                );

            })

            .catch((err) => {

                console.log(
                    "Notification Error:",
                    err
                );

            });


    }, [userId]);


    // =====================================================
    // NOTIFICATION ICON
    // =====================================================

    const getIcon = (title) => {

        const text =
            title?.toLowerCase() || "";


        if (
            text.includes("notice")
        ) {

            return (
                <FaBullhorn
                    className="notification-icon"
                />
            );

        }


        if (
            text.includes("assignment")
        ) {

            return (
                <FaBook
                    className="notification-icon"
                />
            );

        }


        if (
            text.includes("fee")
        ) {

            return (
                <FaMoneyBillWave
                    className="notification-icon"
                />
            );

        }


        return (
            <FaBell
                className="notification-icon"
            />
        );

    };


    // =====================================================
    // NOTIFICATION CLICK
    // =====================================================

    const handleNotificationClick =
        async (item) => {

            try {

                // =========================================
                // MARK AS READ
                // =========================================

                await fetch(
                    `${API_URL}/api/notifications/read/${item._id}`,
                    {
                        method: "PATCH"
                    }
                );


                // =========================================
                // UPDATE UI
                // =========================================

                setNotifications(
                    (prev) =>
                        prev.map(
                            (n) =>
                                n._id === item._id
                                    ? {
                                        ...n,
                                        read: true
                                    }
                                    : n
                        )
                );


                // =========================================
                // CLOSE DROPDOWN
                // =========================================

                setShowNotifications(false);


                // =========================================
                // NAVIGATE
                // =========================================

                if (item.link) {

                    navigate(
                        item.link
                    );

                }

                else {

                    alert(
                        item.message
                    );

                }

            }

            catch (err) {

                console.log(
                    "Notification click error:",
                    err
                );

            }

        };


    // =====================================================
    // UNREAD COUNT
    // =====================================================

    const unreadCount =
        notifications.filter(
            (n) => !n.read
        ).length;


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="topbar">


            {/* =================================================
                LEFT SIDE
            ================================================= */}

            <div className="topbar-left">

                <h2>
                    {title}
                </h2>

            </div>


            {/* =================================================
                RIGHT SIDE
            ================================================= */}

            <div className="topbar-right">


                {/* =================================================
                    NOTIFICATIONS
                ================================================= */}

                <div
                    className="notification"

                    onClick={() =>
                        setShowNotifications(
                            !showNotifications
                        )
                    }
                >

                    <FaBell />


                    {/* =========================================
                        UNREAD BADGE
                    ========================================= */}

                    {unreadCount > 0 && (

                        <span className="badge">
                            {unreadCount}
                        </span>

                    )}


                    {/* =========================================
                        NOTIFICATION DROPDOWN
                    ========================================= */}

                    {showNotifications && (

                        <div
                            className="notification-dropdown"

                            onClick={(e) =>
                                e.stopPropagation()
                            }
                        >

                            <h4>
                                Notifications
                            </h4>


                            {/* =================================
                                EMPTY
                            ================================= */}

                            {notifications.length === 0 ? (

                                <div
                                    className="notification-empty"
                                >

                                    No notifications

                                </div>

                            ) : (

                                notifications.map(
                                    (item) => (

                                        <div
                                            key={
                                                item._id
                                            }

                                            className={
                                                `notification-item ${
                                                    item.read
                                                        ? "read"
                                                        : "unread"
                                                }`
                                            }

                                            onClick={() =>
                                                handleNotificationClick(
                                                    item
                                                )
                                            }
                                        >


                                            {/* =====================
                                                ICON
                                            ===================== */}

                                            {getIcon(
                                                item.title
                                            )}


                                            {/* =====================
                                                CONTENT
                                            ===================== */}

                                            <div
                                                className={
                                                    "notification-content"
                                                }
                                            >

                                                <p>
                                                    {
                                                        item.title
                                                    }
                                                </p>


                                                <small>
                                                    {
                                                        item.message
                                                    }
                                                </small>

                                            </div>

                                        </div>

                                    )
                                )

                            )}

                        </div>

                    )}

                </div>


                {/* =================================================
                    USER PROFILE
                ================================================= */}

                <div className="profile">


                    {/* =========================================
                        PROFILE IMAGE
                    ========================================= */}

                    <img
                        className="profile-avatar"

                        src={profileImage}

                        alt={displayName}

                        onError={(e) => {

                            // Prevent broken image icon

                            e.currentTarget.src =
                                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                    displayName
                                )}&background=04547c&color=ffffff&size=220`;

                        }}
                    />


                    {/* =========================================
                        USER INFORMATION
                    ========================================= */}

                    <div>

                        <h4>
                            {displayName}
                        </h4>


                        <p>
                            {designation}
                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}