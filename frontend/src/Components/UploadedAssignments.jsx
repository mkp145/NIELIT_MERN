export default function UploadedAssignments({ assignments }) {

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this assignment?")) return;

        try {

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/assignment/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await res.json();

            if (data.success) {

                alert("Assignment deleted successfully.");

                window.location.reload();

            } else {

                alert(data.message);

            }

        } catch (err) {

            console.error(err);
            alert("Something went wrong.");

        }

    };

    return (

        <div className="teacher-card">

            <h2>📂 Uploaded Assignments</h2>

            {assignments.length === 0 ? (

                <p>No assignments uploaded.</p>

            ) : (

                assignments.map((item) => (

                    <div
                        key={item._id}
                        className="assignment-item"
                    >

                        <div>

                            <strong>{item.title}</strong>

                            <br />

                            <small>
                                📚 {item.subject} | Semester{" "}
                                {item.semester >= 1 && item.semester <= 8
                                    ? item.semester
                                    : "Invalid"}
                            </small>

                            <br />

                            <small>
                                👨‍🏫 {item.teacherName}
                            </small>

                        </div>

                        <div className="assignment-actions">

                            <a
                                href={`${process.env.REACT_APP_API_URL}/api/assignment/download/${item._id}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="download-btn"
                            >
                                📥 Download
                            </a>

                            <button
                                className="delete-btn"
                                onClick={() => handleDelete(item._id)}
                            >
                                🗑 Delete
                            </button>

                        </div>

                    </div>

                ))

            )}

        </div>

    );

}