import { useState, useEffect } from "react";
import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";
import StudentCard from "../Components/StudentCard";
import "../Pages/Dashboard.css";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("Token");

    if (!token) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    // Add a history entry
    window.history.pushState(null, "", window.location.href);

    const handleBackButton = () => {
      const logout = window.confirm(
        "Are you sure you want to logout?"
      );

      if (logout) {
        localStorage.removeItem("Token");
        navigate("/login", { replace: true });
      } else {
        // Stay on dashboard
        window.history.pushState(null, "", window.location.href);
      }
    };

    window.addEventListener("popstate", handleBackButton);

    return () => {
      window.removeEventListener("popstate", handleBackButton);
    };
  }, [navigate]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      console.error("User ID not found");
      return;
    }

    fetch(`${process.env.REACT_APP_API_URL}/api/student/${userId}`)
      .then((res) => res.json())
      .then((data) => setStudent(data))
      .catch((err) => console.log(err));
  }, []);

  if (!student) {
    return <h2 style={{ textAlign: "center", marginTop: "100px" }}>Loading...</h2>;
  }

  return (
    <div className={`dashboard-container ${open ? "sidebar-open" : ""}`}>

      <Sidebar open={open} setOpen={setOpen} />

      <div className="dashboard-content">

        <Topbar student={student}
          title="Student Dashboard" />

        <div className="dashboard-main">

          {/* Student Profile */}
          <StudentCard student={student} />

          {/* Information Cards */}
          <div className="info-section">

            <div className="info-card">
              <h3>Personal Information</h3>

              <p><strong>Full Name:</strong> {student.fullName}</p>
              <p><strong>Father Name:</strong> {student.fatherName}</p>
              <p><strong>Gender:</strong> {student.gender}</p>
              <p><strong>Date of Birth:</strong> {student.dob}</p>

            </div>

            <div className="info-card">

              <h3>Contact Information</h3>

              <p><strong>Email:</strong> {student.email}</p>
              <p><strong>Phone:</strong> {student.phone}</p>
              <p><strong>Nationality:</strong> {student.nationality}</p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}