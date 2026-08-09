import { useEffect, useState } from "react";
import "./Pages.css";

export default function Notices() {

    const [notices, setNotices] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // =====================================================
    // FETCH NOTICES
    // =====================================================

    useEffect(() => {

        const fetchNotices = async () => {

            try {

                const response = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/notice`
                );


                if (!response.ok) {

                    throw new Error(
                        `HTTP Error: ${response.status}`
                    );

                }


                const data = await response.json();


                console.log(
                    "NOTICE API RESPONSE:",
                    data
                );


                // =================================================
                // CONVERT RESPONSE TO ARRAY
                // =================================================

                let noticeList = [];


                if (Array.isArray(data)) {

                    noticeList = data;

                }

                else if (
                    Array.isArray(data.notices)
                ) {

                    noticeList = data.notices;

                }

                else if (
                    Array.isArray(data.data)
                ) {

                    noticeList = data.data;

                }

                else if (
                    data.data &&
                    Array.isArray(data.data.notices)
                ) {

                    noticeList =
                        data.data.notices;

                }

                else if (
                    Array.isArray(data.result)
                ) {

                    noticeList = data.result;

                }


                setNotices(noticeList);

            }

            catch (err) {

                console.error(
                    "Notice Error:",
                    err
                );

                setError(
                    "Unable to load notices."
                );

                setNotices([]);

            }

            finally {

                setLoading(false);

            }

        };


        fetchNotices();

    }, []);


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="notices-page">

            <h1>
                Latest Notices
            </h1>


            <div className="page-card">


                {/* =========================================
                    LOADING
                ========================================= */}

                {loading && (

                    <p>
                        Loading notices...
                    </p>

                )}


                {/* =========================================
                    ERROR
                ========================================= */}

                {!loading && error && (

                    <p className="notice-error">
                        {error}
                    </p>

                )}


                {/* =========================================
                    EMPTY
                ========================================= */}

                {!loading &&
                    !error &&
                    notices.length === 0 && (

                        <p>
                            No notices available.
                        </p>

                    )
                }


                {/* =========================================
                    NOTICE LIST
                ========================================= */}

                {!loading &&
                    !error &&
                    notices.length > 0 && (

                        <div className="notices-list">

                            {notices.map(
                                (notice) => (

                                    <div
                                        key={notice._id}
                                        className="notice-item"
                                    >

                                        <h3>
                                            {
                                                notice.title
                                            }
                                        </h3>


                                        <p>
                                            {
                                                notice.notice ||
                                                notice.message ||
                                                notice.description ||
                                                ""
                                            }
                                        </p>


                                        {notice.teacherName && (

                                            <small>
                                                👨‍🏫{" "}
                                                {
                                                    notice.teacherName
                                                }
                                            </small>

                                        )}


                                        <br />


                                        {notice.createdAt && (

                                            <small>
                                                📅{" "}
                                                {new Date(
                                                    notice.createdAt
                                                ).toLocaleDateString(
                                                    "en-IN"
                                                )}
                                            </small>

                                        )}

                                    </div>

                                )
                            )}

                        </div>

                    )}

            </div>

        </div>

    );

}