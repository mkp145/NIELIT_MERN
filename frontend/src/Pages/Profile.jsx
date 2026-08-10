import "./Pages.css";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Profile() {

  // Replace with logged-in user's ID later
  const userId = localStorage.getItem("userId");

  const [student, setStudent] = useState(null);
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetchStudent();
  }, []);

  const fetchStudent = async () => {

    try {

      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/student/${userId}`
      );

      setStudent(res.data);

    } catch (err) {

      console.error(err);

    }

  };

  const handleUpload = async () => {

    if (!image) {
      alert("Please select an image.");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {

      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/student/upload-profile/${userId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Photo uploaded successfully!");

      fetchStudent();

    } catch (err) {

      console.error(err);

      alert("Upload failed.");

    }

  };

  if (!student) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (

    <div className="page-container">

      <div className="page-title">
        <h1>Student Profile</h1>
        <p>Personal Information</p>
      </div>

      <div className="profile-card">

        <div className="profile-image">

          <img
            src={
              student.profileImage
                ? student.profileImage
                : "https://ui-avatars.com/api/?name=Student&background=04547c&color=fff&size=220"
            }
            alt="Student"
          />

          <input
            type="file"
            id="profilePhoto"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            hidden
          />

          <label
            htmlFor="profilePhoto"
            className="choose-btn"
          >
            Choose Photo
          </label>

          <button
            className="upload-btn"
            onClick={handleUpload}
          >
            Upload Photo
          </button>

        </div>

        <div className="profile-details">

          <div className="detail">
            <span>Full Name</span>
            <h4>{student.fullName}</h4>
          </div>

          <div className="detail">
            <span>Roll Number</span>
            <h4>{student.rollNo}</h4>
          </div>

          <div className="detail">
            <span>Programme</span>
            <h4>{student.programme}</h4>
          </div>

          <div className="detail">
            <span>Department</span>
            <h4>{student.department}</h4>
          </div>

          <div className="detail">
            <span>Semester</span>
            <h4>{student.semester}</h4>
          </div>

          <div className="detail">
            <span>Email</span>
            <h4>{student.email}</h4>
          </div>

          <div className="detail">
            <span>Phone</span>
            <h4>{student.phone}</h4>
          </div>

          <div className="detail">
            <span>Father's Name</span>
            <h4>{student.fatherName}</h4>
          </div>

          <div className="detail">
            <span>Gender</span>
            <h4>{student.gender}</h4>
          </div>

          <div className="detail">
            <span>Date of Birth</span>
            <h4>{student.dob}</h4>
          </div>

          <div className="detail">
            <span>Nationality</span>
            <h4>{student.nationality}</h4>
          </div>

        </div>

      </div>

    </div>

  );

}
