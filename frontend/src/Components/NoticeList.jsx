import { useEffect, useState } from "react";
import "./AddNotice.css";

export default function NoticeList({ teacher, loadStats }) {

    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);


    // =====================================================
    // LOAD NOTICES
    // =====================================================

    const loadNotices = async () => {

        try {

            setLoading(true);

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/notice`
            );

            const data = await res.json();

            if (data.success) {

                setNotices(
                    data.notices || []
                );

            } else {

                setNotices([]);

            }

        } catch (err) {

            console.log(
                "Notice loading error:",
                err
            );

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // LOAD ON PAGE OPEN
    // =====================================================

    useEffect(() => {

        loadNotices();

    }, []);


    // =====================================================
    // DELETE NOTICE
    // =====================================================

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this notice?"
            );


        if (!confirmDelete) return;


        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/notice/${id}`,
                {
                    method: "DELETE"
                }
            );


            const data = await res.json();


            if (data.success) {

                alert(
                    "Notice deleted successfully."
                );


                // Remove immediately
                setNotices((prev) =>
                    prev.filter(
                        (notice) =>
                            notice._id !== id
                    )
                );


                // Refresh teacher stats if available
                if (
                    teacher &&
                    loadStats
                ) {

                    loadStats(
                        teacher.userId
                    );

                }

            } else {

                alert(
                    data.message ||
                    "Failed to delete notice."
                );

            }

        } catch (err) {

            console.log(
                "Delete Notice Error:",
                err
            );

            alert(
                "Server Error"
            );

        }

    };


    // =====================================================
    // FORMAT DATE
    // =====================================================

    const formatDate = (date) => {

        return new Date(
            date
        ).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    };


    // =====================================================
    // GET CREATOR NAME
    // =====================================================

    const getCreatorName = (notice) => {

        if (
            notice.createdByRole ===
            "admin"
        ) {

            return "Administrator";

        }

        return (
            notice.teacherName ||
            "Teacher"
        );

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="notice-list-card">

                <div className="notice-list-header">

                    <div>

                        <h2>
                            📢 Recent Notices
                        </h2>

                        <p>
                            Loading notices...
                        </p>

                    </div>

                </div>

            </div>

        );

    }


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="notice-list-card">


            {/* =========================================
                HEADER
            ========================================= */}

            <div className="notice-list-header">

                <div>

                    <h2>
                        📢 Recent Notices
                    </h2>

                    <p>
                        Latest announcements
                    </p>

                </div>


                <div className="notice-count">

                    {notices.length}

                </div>

            </div>


            {/* =========================================
                EMPTY
            ========================================= */}

            {notices.length === 0 ? (

                <div className="notice-empty">

                    <div className="notice-empty-icon">
                        📭
                    </div>

                    <h3>
                        No Notices
                    </h3>

                    <p>
                        There are no notices available
                        right now.
                    </p>

                </div>

            ) : (


                /* =====================================
                   NOTICE LIST
                ===================================== */

                <div className="notice-list">

                    {notices.map(
                        (notice) => (

                            <div
                                className={`notice-list-item ${
                                    notice.priority ===
                                    "urgent"
                                        ? "urgent"
                                        : notice.priority ===
                                          "important"
                                        ? "important"
                                        : ""
                                }`}
                                key={
                                    notice._id
                                }
                            >


                                {/* =================================
                                    NOTICE ICON
                                ================================= */}

                                <div className="notice-list-icon">

                                    📢

                                </div>


                                {/* =================================
                                    CONTENT
                                ================================= */}

                                <div className="notice-list-content">


                                    <h3>

                                        {
                                            notice.title
                                        }

                                    </h3>


                                    <p>

                                        {
                                            notice.message
                                        }

                                    </p>


                                    {/* META */}

                                    <div className="notice-meta">

                                        <span>

                                            👤{" "}

                                            {
                                                getCreatorName(
                                                    notice
                                                )
                                            }

                                        </span>


                                        <span>

                                            📅{" "}

                                            {
                                                formatDate(
                                                    notice.createdAt
                                                )
                                            }

                                        </span>


                                        {notice.priority &&
                                            notice.priority !==
                                                "normal" && (

                                                <span
                                                    className={`notice-priority ${notice.priority}`}
                                                >

                                                    {notice.priority}

                                                </span>

                                            )}

                                    </div>

                                </div>


                                {/* =================================
                                    DELETE
                                ================================= */}

                                <button
                                    className="notice-delete-btn"
                                    onClick={() =>
                                        handleDelete(
                                            notice._id
                                        )
                                    }
                                    title="Delete Notice"
                                >

                                    🗑️

                                </button>

                            </div>

                        )
                    )}

                </div>

            )}

        </div>

    );

}