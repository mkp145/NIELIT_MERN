import { useState } from "react";

export default function Assignment({ teacher, loadAssignments }) {

    const [title, setTitle] = useState("");
    const [subject, setSubject] = useState("");
    const [semester, setSemester] = useState("");
    const [description, setDescription] = useState("");
    const [file, setFile] = useState(null);

    const handleUpload = async () => {

        if (!title || !subject || semester === "" || !file) {
            alert("Please fill all required fields.");
            return;
        }

        // Semester Validation
        const sem = Number(semester);

        if (sem < 1 || sem > 8) {
            alert("Semester must be between 1 and 8.");
            return;
        }

        const formData = new FormData();

        formData.append("teacherId", teacher.userId);
        formData.append("teacherName", teacher.fullName);
        formData.append("title", title);
        formData.append("subject", subject);
        formData.append("semester", sem);
        formData.append("description", description);
        formData.append("file", file);

        try {

            const response = await fetch(
                `${process.env.REACT_APP_API_URL}/api/assignment/upload`,
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await response.json();

            if (response.ok && data.success) {

                alert("✅ Assignment Uploaded Successfully!");

                setTitle("");
                setSubject("");
                setSemester("");
                setDescription("");
                setFile(null);

                document.getElementById("assignmentFile").value = "";

                if (loadAssignments) {
                    loadAssignments();
                }

            } else {

                alert(data.message);

            }

        } catch (err) {

            console.log(err);
            alert("Upload Failed!");

        }

    };

    return (

        <div className="teacher-card upload-box">

            <h2>📤 Upload Assignment</h2>

            <input
                type="text"
                placeholder="Assignment Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
            />

            <input
                type="number"
                placeholder="Semester (1-8)"
                min="1"
                max="8"
                value={semester}
                onChange={(e) => {

                    const value = e.target.value;

                    // Allow clearing the field
                    if (value === "") {
                        setSemester("");
                        return;
                    }

                    const num = Number(value);

                    // Only allow values between 1 and 8
                    if (num >= 1 && num <= 8) {
                        setSemester(value);
                    }

                }}
            />

            <textarea
                rows="4"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <input
                id="assignmentFile"
                type="file"
                accept=".pdf,.doc,.docx,.ppt,.pptx"
                onChange={(e) => setFile(e.target.files[0])}
            />

            <button onClick={handleUpload}>
                Upload Assignment
            </button>

        </div>

    );

}