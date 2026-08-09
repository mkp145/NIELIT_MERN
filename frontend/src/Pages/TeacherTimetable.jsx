import { useEffect, useState } from "react";
import "./Pages.css";

export default function TeacherTimetable() {

    // =====================================================
    // API
    // =====================================================

    const API_URL =
        `${process.env.REACT_APP_API_URL}/api/timetable`;


    // =====================================================
    // STATE
    // =====================================================

    const [timetable, setTimetable] = useState([]);

    const [loading, setLoading] = useState(true);

    const [showForm, setShowForm] = useState(false);

    const [editingId, setEditingId] = useState(null);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    const [form, setForm] = useState({

        day: "",

        time: "",

        subject: "",

        teacher: "",

        room: ""

    });


    // =====================================================
    // DAYS
    // =====================================================

    const days = [

        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"

    ];


    // =====================================================
    // FETCH TIMETABLE
    // =====================================================

    const fetchTimetable = async () => {

        try {

            setLoading(true);

            setError("");

            const response =
                await fetch(API_URL);


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(

                    data.message ||
                    "Failed to fetch timetable"

                );

            }


            /*
                Backend returns:

                {
                    success: true,
                    timetable: [...]
                }
            */

            if (
                Array.isArray(
                    data.timetable
                )
            ) {

                setTimetable(
                    data.timetable
                );

            } else {

                setTimetable([]);

            }


        } catch (err) {

            console.error(
                "Fetch Timetable Error:",
                err
            );

            setError(
                err.message ||
                "Unable to fetch timetable"
            );

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // LOAD TIMETABLE
    // =====================================================

    useEffect(() => {

        fetchTimetable();

    }, []);


    // =====================================================
    // HANDLE INPUT
    // =====================================================

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;


        setForm((prev) => ({

            ...prev,

            [name]: value

        }));


        // Remove old error while typing

        if (error) {

            setError("");

        }

    };


    // =====================================================
    // RESET FORM
    // =====================================================

    const resetForm = () => {

        setForm({

            day: "",

            time: "",

            subject: "",

            teacher: "",

            room: ""

        });


        setEditingId(null);

        setShowForm(false);

        setError("");

    };


    // =====================================================
    // OPEN ADD FORM
    // =====================================================

    const openAddForm = () => {

        setForm({

            day: "",

            time: "",

            subject: "",

            teacher: "",

            room: ""

        });


        setEditingId(null);

        setError("");

        setSuccess("");

        setShowForm(true);

    };


    // =====================================================
    // EDIT
    // =====================================================

    const handleEdit = (item) => {

        setEditingId(item._id);


        setForm({

            day:
                item.day || "",

            time:
                item.time || "",

            subject:
                item.subject || "",

            teacher:
                item.teacherName ||
                item.teacher ||
                "",

            room:
                item.room || ""

        });


        setError("");

        setSuccess("");

        setShowForm(true);

    };


    // =====================================================
    // VALIDATE FORM
    // =====================================================

    const validateForm = () => {

        if (!form.day.trim()) {

            setError(
                "Please select a day."
            );

            return false;

        }


        if (!form.time.trim()) {

            setError(
                "Please enter the class time."
            );

            return false;

        }


        if (!form.subject.trim()) {

            setError(
                "Please enter the subject."
            );

            return false;

        }


        if (!form.teacher.trim()) {

            setError(
                "Please enter the teacher name."
            );

            return false;

        }


        if (!form.room.trim()) {

            setError(
                "Please enter the room number."
            );

            return false;

        }


        return true;

    };


    // =====================================================
    // ADD / UPDATE
    // =====================================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        setSuccess("");


        // -------------------------------------------------
        // FRONTEND VALIDATION
        // -------------------------------------------------

        if (!validateForm()) {

            return;

        }


        // -------------------------------------------------
        // PAYLOAD
        // -------------------------------------------------

        const payload = {

            day:
                form.day.trim(),

            time:
                form.time.trim(),

            subject:
                form.subject.trim(),

            teacherName:
                form.teacher.trim(),

            room:
                form.room.trim()

        };


        console.log(
            "Sending timetable:",
            payload
        );


        try {

            const url = editingId

                ? `${API_URL}/${editingId}`

                : API_URL;


            const method = editingId

                ? "PUT"

                : "POST";


            const response =
                await fetch(url, {

                    method,

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify(
                            payload
                        )

                });


            const data =
                await response.json();


            console.log(
                "Backend response:",
                data
            );


            if (!response.ok) {

                throw new Error(

                    data.message ||
                    "Failed to save timetable"

                );

            }


            // -------------------------------------------------
            // SUCCESS
            // -------------------------------------------------

            setSuccess(

                editingId

                    ? "Timetable updated successfully."

                    : "Timetable added successfully."

            );


            resetForm();


            await fetchTimetable();


        } catch (err) {

            console.error(
                "Save Timetable Error:",
                err
            );


            setError(

                err.message ||
                "Failed to save timetable"

            );

        }

    };


    // =====================================================
    // DELETE
    // =====================================================

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(

                "Are you sure you want to delete this timetable entry?"

            );


        if (!confirmDelete) {

            return;

        }


        try {

            setError("");

            setSuccess("");


            const response =
                await fetch(

                    `${API_URL}/${id}`,

                    {
                        method: "DELETE"
                    }

                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(

                    data.message ||
                    "Failed to delete timetable"

                );

            }


            setSuccess(
                "Timetable deleted successfully."
            );


            await fetchTimetable();


        } catch (err) {

            console.error(
                "Delete Timetable Error:",
                err
            );


            setError(

                err.message ||
                "Failed to delete timetable"

            );

        }

    };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="teacher-timetable-page">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="page-header">

                <div>

                    <h1>
                        Timetable Management
                    </h1>

                    <p>
                        Add, edit and manage your class timetable.
                    </p>

                </div>


                <button
                    type="button"
                    className="primary-btn"
                    onClick={openAddForm}
                >
                    + Add Class
                </button>

            </div>


            {/* =================================================
                SUCCESS
            ================================================= */}

            {success && (

                <div className="success-message">

                    {success}

                </div>

            )}


            {/* =================================================
                ERROR
            ================================================= */}

            {error && (

                <div className="error-message">

                    {error}

                </div>

            )}


            {/* =================================================
                ADD / EDIT FORM
            ================================================= */}

            {showForm && (

                <div className="page-card timetable-form-card">

                    <div className="form-header">

                        <h2>

                            {editingId

                                ? "Edit Class"

                                : "Add Timetable"}

                        </h2>


                        <button
                            type="button"
                            className="close-btn"
                            onClick={resetForm}
                        >
                            ×
                        </button>

                    </div>


                    <form
                        className="timetable-form"
                        onSubmit={handleSubmit}
                    >

                        {/* ================================
                            DAY
                        ================================= */}

                        <div className="form-group">

                            <label htmlFor="day">
                                Day *
                            </label>


                            <select
                                id="day"
                                name="day"
                                value={form.day}
                                onChange={handleChange}
                            >

                                <option value="">
                                    Select Day
                                </option>


                                {days.map(
                                    (day) => (

                                        <option
                                            key={day}
                                            value={day}
                                        >
                                            {day}
                                        </option>

                                    )
                                )}

                            </select>

                        </div>


                        {/* ================================
                            TIME
                        ================================= */}

                        <div className="form-group">

                            <label htmlFor="time">
                                Time *
                            </label>


                            <input
                                id="time"
                                type="text"
                                name="time"
                                value={form.time}
                                onChange={handleChange}
                                placeholder="e.g. 09:00 AM - 10:00 AM"
                            />

                        </div>


                        {/* ================================
                            SUBJECT
                        ================================= */}

                        <div className="form-group">

                            <label htmlFor="subject">
                                Subject *
                            </label>


                            <input
                                id="subject"
                                type="text"
                                name="subject"
                                value={form.subject}
                                onChange={handleChange}
                                placeholder="e.g. Machine Learning"
                            />

                        </div>


                        {/* ================================
                            TEACHER
                        ================================= */}

                        <div className="form-group">

                            <label htmlFor="teacher">
                                Teacher *
                            </label>


                            <input
                                id="teacher"
                                type="text"
                                name="teacher"
                                value={form.teacher}
                                onChange={handleChange}
                                placeholder="e.g. Prof. Anjali Verma"
                            />

                        </div>


                        {/* ================================
                            ROOM
                        ================================= */}

                        <div className="form-group">

                            <label htmlFor="room">
                                Room No. *
                            </label>


                            <input
                                id="room"
                                type="text"
                                name="room"
                                value={form.room}
                                onChange={handleChange}
                                placeholder="e.g. Lab 2 / Room 101"
                            />

                        </div>


                        {/* ================================
                            BUTTONS
                        ================================= */}

                        <div className="form-buttons">

                            <button
                                type="submit"
                                className="primary-btn"
                            >

                                {editingId

                                    ? "Update Class"

                                    : "Add Class"}

                            </button>


                            <button
                                type="button"
                                className="secondary-btn"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            )}


            {/* =================================================
                LOADING
            ================================================= */}

            {loading ? (

                <div className="page-card empty-state">

                    <p>
                        Loading timetable...
                    </p>

                </div>

            ) : timetable.length === 0 ? (

                /* =================================================
                    EMPTY
                ================================================= */

                <div className="page-card empty-state">

                    <h2>
                        No Timetable Entries
                    </h2>

                    <p>
                        Click <strong>+ Add Class</strong> to
                        create your first timetable entry.
                    </p>

                </div>

            ) : (

                /* =================================================
                    TIMETABLE
                ================================================= */

                <div className="timetable-list">

                    {days.map((day) => {

                        const dayEntries =
                            timetable.filter(

                                (item) =>
                                    item.day === day

                            );


                        if (
                            dayEntries.length === 0
                        ) {

                            return null;

                        }


                        return (

                            <div
                                className="page-card timetable-day-card"
                                key={day}
                            >

                                <div className="timetable-day-title">

                                    {day}

                                </div>


                                <div className="timetable-table-wrapper">

                                    <table className="timetable-table">

                                        <thead>

                                            <tr>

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

                                                <th>
                                                    Actions
                                                </th>

                                            </tr>

                                        </thead>


                                        <tbody>

                                            {dayEntries.map(
                                                (item) => (

                                                    <tr
                                                        key={
                                                            item._id
                                                        }
                                                    >

                                                        <td>
                                                            {
                                                                item.time
                                                            }
                                                        </td>


                                                        <td>
                                                            <strong>
                                                                {
                                                                    item.subject
                                                                }
                                                            </strong>
                                                        </td>


                                                        <td>
                                                            {
                                                                item.teacherName ||
                                                                item.teacher ||
                                                                "N/A"
                                                            }
                                                        </td>


                                                        <td>

                                                            <span className="room-badge">

                                                                {
                                                                    item.room ||
                                                                    "Not assigned"
                                                                }

                                                            </span>

                                                        </td>


                                                        <td>

                                                            <div className="timetable-actions">

                                                                <button
                                                                    type="button"
                                                                    className="edit-btn"
                                                                    onClick={() =>
                                                                        handleEdit(
                                                                            item
                                                                        )
                                                                    }
                                                                >
                                                                    Edit
                                                                </button>


                                                                <button
                                                                    type="button"
                                                                    className="delete-btn"
                                                                    onClick={() =>
                                                                        handleDelete(
                                                                            item._id
                                                                        )
                                                                    }
                                                                >
                                                                    Delete
                                                                </button>

                                                            </div>

                                                        </td>

                                                    </tr>

                                                )
                                            )}

                                        </tbody>

                                    </table>

                                </div>

                            </div>

                        );

                    })}

                </div>

            )}

        </div>

    );

}