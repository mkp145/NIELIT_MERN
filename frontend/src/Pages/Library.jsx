import { useEffect, useState } from "react";
import "./Pages.css";

export default function Library() {

    const [books, setBooks] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // =====================================================
    // FETCH LIBRARY
    // =====================================================

    useEffect(() => {

        const fetchLibrary = async () => {

            try {

                const userId =
                    localStorage.getItem("userId");


                if (!userId) {

                    setError(
                        "Student ID not found."
                    );

                    setLoading(false);

                    return;

                }


                const response =
                    await fetch(
                        `${process.env.REACT_APP_API_URL}/api/library/${userId}`
                    );


                if (!response.ok) {

                    throw new Error(
                        `HTTP Error: ${response.status}`
                    );

                }


                const data =
                    await response.json();


                console.log(
                    "LIBRARY API RESPONSE:",
                    data
                );


                if (Array.isArray(data)) {

                    setBooks(data);

                }

                else if (
                    Array.isArray(data.books)
                ) {

                    setBooks(data.books);

                }

                else {

                    setBooks([]);

                }


            } catch (err) {

                console.error(
                    "Library Error:",
                    err
                );

                setError(
                    "Unable to load library records."
                );

                setBooks([]);

            } finally {

                setLoading(false);

            }

        };


        fetchLibrary();

    }, []);


    // =====================================================
    // DATE FORMAT
    // =====================================================

    const formatDate = (date) => {

        if (!date) {
            return "-";
        }

        return new Date(
            date
        ).toLocaleDateString(
            "en-IN"
        );

    };


    // =====================================================
    // STATUS
    // =====================================================

    const getStatusClass = (status) => {

        if (status === "returned") {
            return "library-status returned";
        }

        if (status === "overdue") {
            return "library-status overdue";
        }

        return "library-status issued";

    };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="library-page">

            <h1>
                Library
            </h1>


            <div className="page-card">


                {loading && (

                    <p className="library-message">
                        Loading library...
                    </p>

                )}


                {!loading && error && (

                    <p className="library-error">
                        {error}
                    </p>

                )}


                {!loading &&
                    !error &&
                    books.length === 0 && (

                        <p className="library-message">
                            No books issued.
                        </p>

                    )
                }


                {!loading &&
                    !error &&
                    books.length > 0 && (

                        <div className="library-table-wrapper">

                            <table className="library-table">

                                <thead>

                                    <tr>

                                        <th>
                                            Book
                                        </th>

                                        <th>
                                            Author
                                        </th>

                                        <th>
                                            Issue Date
                                        </th>

                                        <th>
                                            Due Date
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {books.map(
                                        (book) => (

                                            <tr
                                                key={
                                                    book._id
                                                }
                                            >

                                                <td>
                                                    <strong>
                                                        {
                                                            book.bookTitle
                                                        }
                                                    </strong>
                                                </td>


                                                <td>
                                                    {
                                                        book.author ||
                                                        "-"
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        formatDate(
                                                            book.issueDate
                                                        )
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        formatDate(
                                                            book.dueDate
                                                        )
                                                    }
                                                </td>


                                                <td>

                                                    <span
                                                        className={
                                                            getStatusClass(
                                                                book.status
                                                            )
                                                        }
                                                    >
                                                        {
                                                            book.status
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