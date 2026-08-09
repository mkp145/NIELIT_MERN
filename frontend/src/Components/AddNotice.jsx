import { useState } from "react";
import "./AddNotice.css";

export default function AddNotice({ teacher, admin }) {

    const [title, setTitle] = useState("");
    const [message, setMessage] = useState("");

    const [targetAudience, setTargetAudience] =
        useState("all");

    const [priority, setPriority] =
        useState("normal");

    const [loading, setLoading] =
        useState(false);


    // =====================================
    // GET USER ROLE
    // =====================================

    const role =
        localStorage.getItem("role");


    // =====================================
    // PUBLISH NOTICE
    // =====================================

    const handleSubmit = async () => {

        if (
            !title.trim() ||
            !message.trim()
        ) {

            alert(
                "Please fill all fields."
            );

            return;
        }


        setLoading(true);


        try {

            // =====================================
            // CREATOR INFORMATION
            // =====================================

            let creatorId = "";
            let creatorName = "";


            // TEACHER

            if (
                role === "teacher" &&
                teacher
            ) {

                creatorId =
                    teacher.userId;

                creatorName =
                    teacher.fullName;

            }


            // ADMIN

            else if (
                role === "admin"
            ) {

                creatorId =
                    localStorage.getItem(
                        "userId"
                    ) || "admin";


                creatorName =
                    admin?.fullName ||
                    localStorage.getItem(
                        "fullName"
                    ) ||
                    "Administrator";

            }


            // =====================================
            // SEND NOTICE
            // =====================================

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/notice`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        teacherId:
                            creatorId,

                        teacherName:
                            creatorName,

                        createdByRole:
                            role,

                        title:
                            title.trim(),

                        message:
                            message.trim(),

                        targetAudience:
                            targetAudience,

                        priority:
                            priority

                    })
                }
            );


            const data =
                await res.json();


            // =====================================
            // SUCCESS
            // =====================================

            if (data.success) {

                alert(
                    "Notice Published Successfully!"
                );


                // Clear form

                setTitle("");

                setMessage("");

                setTargetAudience(
                    "all"
                );

                setPriority(
                    "normal"
                );


                // Refresh dashboard

                window.location.reload();

            }


            // =====================================
            // ERROR
            // =====================================

            else {

                alert(
                    data.message ||
                    "Failed to publish notice."
                );

            }

        }


        // =====================================
        // SERVER ERROR
        // =====================================

        catch (err) {

            console.log(
                "Notice Error:",
                err
            );

            alert(
                "Server Error"
            );

        }


        finally {

            setLoading(false);

        }

    };


    // =====================================
    // UI
    // =====================================

    return (

        <div className="teacher-card notice-box">


            {/* =================================
                HEADER
            ================================= */}

            <div className="notice-form-header">

                <div>

                    <h2>
                        📢 Publish Notice
                    </h2>

                    <p>
                        Create an announcement
                        for users.
                    </p>

                </div>

            </div>


            {/* =================================
                TITLE
            ================================= */}

            <div className="notice-form-group">

                <label>
                    Notice Title
                </label>

                <input
                    type="text"
                    placeholder="Enter notice title..."
                    value={title}
                    onChange={(e) =>
                        setTitle(
                            e.target.value
                        )
                    }
                />

            </div>


            {/* =================================
                MESSAGE
            ================================= */}

            <div className="notice-form-group">

                <label>
                    Message
                </label>

                <textarea
                    rows="5"
                    placeholder="Write your notice..."
                    value={message}
                    onChange={(e) =>
                        setMessage(
                            e.target.value
                        )
                    }
                />

            </div>


            {/* =================================
                OPTIONS
            ================================= */}

            <div className="notice-options">


                {/* TARGET AUDIENCE */}

                <div className="notice-form-group">

                    <label>
                        🎯 Target Audience
                    </label>

                    <select
                        value={
                            targetAudience
                        }
                        onChange={(e) =>
                            setTargetAudience(
                                e.target.value
                            )
                        }
                    >

                        <option value="all">
                            Everyone
                        </option>

                        <option value="students">
                            Students Only
                        </option>

                        <option value="teachers">
                            Teachers Only
                        </option>

                    </select>

                </div>


                {/* PRIORITY */}

                <div className="notice-form-group">

                    <label>
                        ⚡ Priority
                    </label>

                    <select
                        value={
                            priority
                        }
                        onChange={(e) =>
                            setPriority(
                                e.target.value
                            )
                        }
                    >

                        <option value="normal">
                            Normal
                        </option>

                        <option value="important">
                            Important
                        </option>

                        <option value="urgent">
                            Urgent
                        </option>

                    </select>

                </div>

            </div>


            {/* =================================
                PUBLISH BUTTON
            ================================= */}

            <button
                className="publish-notice-btn"
                onClick={
                    handleSubmit
                }
                disabled={
                    loading
                }
            >

                {loading
                    ? "Publishing..."
                    : "📢 Publish Notice"}

            </button>

        </div>

    );

}