import { useEffect, useState } from "react";
import "./Pages.css";

export default function Timetable() {

    const [timetable, setTimetable] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // =====================================================
    // FETCH TIMETABLE
    // =====================================================

    useEffect(() => {

        const fetchTimetable = async () => {

            try {

                setLoading(true);

                setError("");


                const response = await fetch(
                    `${process.env.REACT_APP_API_URL}/api/timetable`
                );


                if (!response.ok) {

                    throw new Error(
                        `Server error: ${response.status}`
                    );

                }


                const data =
                    await response.json();


                console.log(
                    "TIMETABLE API RESPONSE:",
                    data
                );


                // =================================================
                // HANDLE API RESPONSE
                // =================================================

                let timetableData = [];


                if (Array.isArray(data)) {

                    timetableData = data;

                }

                else if (
                    Array.isArray(data.timetable)
                ) {

                    timetableData =
                        data.timetable;

                }

                else if (
                    Array.isArray(data.data)
                ) {

                    timetableData =
                        data.data;

                }

                else if (
                    data.data &&
                    Array.isArray(data.data.timetable)
                ) {

                    timetableData =
                        data.data.timetable;

                }


                setTimetable(
                    Array.isArray(timetableData)
                        ? timetableData
                        : []
                );


            } catch (err) {

                console.error(
                    "Timetable Error:",
                    err
                );

                setError(
                    "Unable to load timetable."
                );

                setTimetable([]);

            } finally {

                setLoading(false);

            }

        };


        fetchTimetable();

    }, []);


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="timetable-page">

            <h1>
                Class Timetable
            </h1>


            <div className="page-card">


                {/* =========================================
                    LOADING
                ========================================= */}

                {loading && (

                    <p className="timetable-message">
                        Loading timetable...
                    </p>

                )}


                {/* =========================================
                    ERROR
                ========================================= */}

                {!loading && error && (

                    <p className="timetable-error">
                        {error}
                    </p>

                )}


                {/* =========================================
                    EMPTY
                ========================================= */}

                {!loading &&
                    !error &&
                    timetable.length === 0 && (

                        <p className="timetable-message">
                            No timetable available.
                        </p>

                    )
                }


                {/* =========================================
                    TIMETABLE
                ========================================= */}

                {!loading &&
                    !error &&
                    timetable.length > 0 && (

                        <div className="timetable-table-wrapper">

                            <table className="timetable-table">

                                <thead>

                                    <tr>

                                        <th>
                                            Day
                                        </th>

                                        <th>
                                            Time
                                        </th>

                                        <th>
                                            Subject
                                        </th>

                                        <th>
                                            Teacher
                                        </th>

                                        <th>
                                            Room
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {timetable.map(
                                        (item, index) => (

                                            <tr
                                                key={
                                                    item._id ||
                                                    index
                                                }
                                            >

                                                <td>
                                                    {
                                                        item.day ||
                                                        item.date ||
                                                        "-"
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        item.time ||
                                                        item.timeSlot ||
                                                        "-"
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        item.subject ||
                                                        item.course ||
                                                        item.subjectName ||
                                                        "-"
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        item.teacherName ||
                                                        item.teacher ||
                                                        "-"
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        item.room ||
                                                        item.roomNo ||
                                                        "-"
                                                    }
                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

            </div>

        </div>

    );

}