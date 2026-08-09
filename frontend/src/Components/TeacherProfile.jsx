import React from "react";

export default function TeacherProfile({ teacher }) {
    return (
        <div className="teacher-profile">

            {/* ================= PROFILE PHOTO ================= */}

            <div className="teacher-photo-wrapper">
                <img
                    src={
                        teacher.profileImage ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            teacher.fullName
                        )}&background=04547c&color=ffffff&size=200`
                    }
                    alt={teacher.fullName}
                    className="teacher-profile-img"
                />
            </div>

            {/* ================= TEACHER INFORMATION ================= */}

            <div className="teacher-info">

                <h2>{teacher.fullName}</h2>

                <p>
                    <strong>Employee ID:</strong>{" "}
                    {teacher.employeeId}
                </p>

                <p>
                    <strong>Department:</strong>{" "}
                    {teacher.department}
                </p>

                <p>
                    <strong>Designation:</strong>{" "}
                    {teacher.designation}
                </p>

                <p>
                    <strong>Qualification:</strong>{" "}
                    {teacher.qualification}
                </p>

                <p>
                    <strong>Specialization:</strong>{" "}
                    {teacher.specialization}
                </p>

                <p>
                    <strong>Email:</strong>{" "}
                    {teacher.email}
                </p>

                <p>
                    <strong>Phone:</strong>{" "}
                    {teacher.phone}
                </p>

                <p>
                    <strong>Joining Date:</strong>{" "}
                    {teacher.joiningDate}
                </p>

            </div>

        </div>
    );
}