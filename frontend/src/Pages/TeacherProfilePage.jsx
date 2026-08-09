import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TeacherProfilePage.css";

export default function TeacherProfilePage() {
    const navigate = useNavigate();

    const [teacher, setTeacher] = useState(null);
    const [preview, setPreview] = useState("");
    const [file, setFile] = useState(null);

    const fileRef = useRef();

    // ===============================
    // Check Login + Load Teacher
    // ===============================
    useEffect(() => {
        const token = localStorage.getItem("Token");
        const role = localStorage.getItem("role");
        const userId = localStorage.getItem("userId");

        if (!token || role !== "teacher") {
            navigate("/login");
            return;
        }

        if (!userId) {
            navigate("/login");
            return;
        }

        fetch(`${process.env.REACT_APP_API_URL}/api/teacher/${userId}`)
            .then((res) => res.json())
            .then((data) => {
                if (data.success === false) {
                    alert(data.message);
                    return;
                }

                setTeacher(data);
                setPreview(data.profileImage || "");
            })
            .catch((err) => {
                console.log(err);
            });

    }, [navigate]);

    // ===============================
    // Choose Photo
    // ===============================
    const choosePhoto = () => {
        fileRef.current.click();
    };

    // ===============================
    // Preview Photo
    // ===============================
    const handleImage = (e) => {
        const selectedFile = e.target.files[0];

        if (!selectedFile) return;

        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
    };

    // ===============================
    // Upload Photo
    // ===============================
    const uploadPhoto = async () => {

        if (!file) {
            alert("Please choose a photo first.");
            return;
        }

        const userId = localStorage.getItem("userId");

        try {

            const formData = new FormData();

            formData.append("photo", file);

            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/teacher/upload/${userId}`,
                {
                    method: "PUT",
                    body: formData
                }
            );

            const data = await res.json();

            if (res.ok && data.success) {

                setPreview(data.image);
                setTeacher((prev) => ({
                    ...prev,
                    profileImage: data.image
                }));

                setFile(null);

                if (fileRef.current) {
                    fileRef.current.value = "";
                }

                alert("Profile photo updated successfully!");

            } else {

                alert(data.message || "Photo upload failed.");

            }

        } catch (err) {

            console.log(err);
            alert("Upload Failed!");

        }
    };

    // ===============================
    // Loading
    // ===============================
    if (!teacher) {
        return (
            <div className="loading-screen">
                <h2>Loading Teacher Profile...</h2>
            </div>
        );
    }

    return (
        <div className="teacher-profile-page">
            
            <h1 className="profile-heading">
                Teacher Profile
            </h1>

            <p className="profile-subtitle">
                Personal Information
            </p>

            <div className="teacher-profile-card">

                {/* ================= LEFT ================= */}

                <div className="teacher-photo-section">

                    <img
                        className="teacher-photo"
                        src={
                            preview ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                teacher.fullName
                            )}&background=04547c&color=ffffff&size=300`
                        }
                        alt={teacher.fullName}
                    />

                    <input
                        type="file"
                        hidden
                        ref={fileRef}
                        accept="image/*"
                        onChange={handleImage}
                    />

                    <button
                        className="choose-photo-btn"
                        onClick={choosePhoto}
                    >
                        📷 Choose Photo
                    </button>

                    <button
                        className="upload-photo-btn"
                        onClick={uploadPhoto}
                    >
                        ⬆ Upload Photo
                    </button>

                </div>

                {/* ================= RIGHT ================= */}

                <div className="teacher-info-grid">

                    <div className="info-box">
                        <span>Full Name</span>
                        <h3>{teacher.fullName || "N/A"}</h3>
                    </div>

                    <div className="info-box">
                        <span>Employee ID</span>
                        <h3>{teacher.employeeId || "N/A"}</h3>
                    </div>

                    <div className="info-box">
                        <span>Department</span>
                        <h3>{teacher.department || "N/A"}</h3>
                    </div>

                    <div className="info-box">
                        <span>Designation</span>
                        <h3>{teacher.designation || "N/A"}</h3>
                    </div>

                    <div className="info-box">
                        <span>Qualification</span>
                        <h3>{teacher.qualification || "N/A"}</h3>
                    </div>

                    <div className="info-box">
                        <span>Specialization</span>
                        <h3>{teacher.specialization || "N/A"}</h3>
                    </div>

                    <div className="info-box">
                        <span>Email</span>
                        <h3>{teacher.email || "N/A"}</h3>
                    </div>

                    <div className="info-box">
                        <span>Phone</span>
                        <h3>{teacher.phone || "N/A"}</h3>
                    </div>

                    <div className="info-box">
                        <span>Joining Date</span>
                        <h3>{teacher.joiningDate || "N/A"}</h3>
                    </div>

                </div>

            </div>

        </div>
    );
}