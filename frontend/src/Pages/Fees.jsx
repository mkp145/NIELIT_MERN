import { useEffect, useState } from "react";
import "./Pages.css";

export default function Fees() {

    const [fees, setFees] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // =====================================================
    // FETCH FEES
    // =====================================================

    useEffect(() => {

        const fetchFees = async () => {

            try {

                const studentId =
                    localStorage.getItem("userId");


                if (!studentId) {

                    setError(
                        "User ID not found."
                    );

                    setLoading(false);

                    return;

                }


                const response =
                    await fetch(
                        `${process.env.REACT_APP_API_URL}/api/fees`
                    );


                if (!response.ok) {

                    throw new Error(
                        `HTTP Error: ${response.status}`
                    );

                }


                const data =
                    await response.json();


                console.log(
                    "FEES RESPONSE:",
                    data
                );


                if (
                    !data.success ||
                    !Array.isArray(data.fees)
                ) {

                    setFees([]);

                    return;

                }


                // =================================================
                // SHOW ONLY CURRENT USER'S FEES
                // =================================================

                const userFees =
                    data.fees.filter(
                        (fee) =>
                            fee.studentId ===
                            studentId
                    );


                setFees(userFees);


            } catch (err) {

                console.error(
                    "Fees Error:",
                    err
                );

                setError(
                    "Unable to fetch fee details."
                );

            } finally {

                setLoading(false);

            }

        };


        fetchFees();

    }, []);


    // =====================================================
    // FORMAT DATE
    // =====================================================

    const formatDate = (date) => {

        if (!date) {
            return "-";
        }

        return new Date(date)
            .toLocaleDateString("en-IN");

    };


    // =====================================================
    // STATUS CLASS
    // =====================================================

    const getStatusClass = (status) => {

        if (status === "Paid") {

            return "fee-status paid";

        }

        if (status === "Partial") {

            return "fee-status partial";

        }

        return "fee-status pending";

    };


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div className="fees-page">

            <h1>
                Fee Details
            </h1>


            <div className="page-card">


                {/* LOADING */}

                {loading && (

                    <p className="fee-message">
                        Loading fee details...
                    </p>

                )}


                {/* ERROR */}

                {!loading && error && (

                    <p className="fee-error">
                        {error}
                    </p>

                )}


                {/* NO FEES */}

                {!loading &&
                    !error &&
                    fees.length === 0 && (

                        <p className="fee-message">
                            No fee records available.
                        </p>

                    )
                }


                {/* FEES */}

                {!loading &&
                    !error &&
                    fees.length > 0 && (

                        <div className="fee-table-wrapper">

                            <table className="fee-table">

                                <thead>

                                    <tr>

                                        <th>
                                            Fee Type
                                        </th>

                                        <th>
                                            Course
                                        </th>

                                        <th>
                                            Semester
                                        </th>

                                        <th>
                                            Total
                                        </th>

                                        <th>
                                            Paid
                                        </th>

                                        <th>
                                            Due
                                        </th>

                                        <th>
                                            Payment Date
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {fees.map(
                                        (fee) => (

                                            <tr
                                                key={
                                                    fee._id
                                                }
                                            >

                                                <td>
                                                    {
                                                        fee.feeType
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        fee.course
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        fee.semester
                                                    }
                                                </td>


                                                <td>
                                                    ₹
                                                    {
                                                        fee.totalAmount
                                                    }
                                                </td>


                                                <td>
                                                    ₹
                                                    {
                                                        fee.paidAmount
                                                    }
                                                </td>


                                                <td>
                                                    ₹
                                                    {
                                                        fee.dueAmount
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        formatDate(
                                                            fee.paymentDate
                                                        )
                                                    }
                                                </td>


                                                <td>

                                                    <span
                                                        className={
                                                            getStatusClass(
                                                                fee.status
                                                            )
                                                        }
                                                    >

                                                        {
                                                            fee.status
                                                        }

                                                    </span>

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