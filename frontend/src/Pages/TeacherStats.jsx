import "../Pages/TeacherDashboard.css";
import {
  FaUserGraduate,
  FaBookOpen,
  FaBullhorn,
  FaClipboardList,
} from "react-icons/fa";

export default function TeacherStats({ stats }) {
  return (
    <div className="stats-grid">

      <div className="stat-card">
        <FaUserGraduate className="stat-icon" />

        <div>
          <h2>{stats.students}</h2>
          <p>Total Students</p>
        </div>
      </div>

      <div className="stat-card">
        <FaBookOpen className="stat-icon" />

        <div>
          <h2>{stats.subjects}</h2>
          <p>Subjects</p>
        </div>
      </div>

      <div className="stat-card">
        <FaBullhorn className="stat-icon" />

        <div>
          <h2>{stats.notices}</h2>
          <p>Published Notices</p>
        </div>
      </div>

      <div className="stat-card">
        <FaClipboardList className="stat-icon" />

        <div>
          <h2>{stats.assignments}</h2>
          <p>Assignments</p>
        </div>
      </div>

    </div>
  );
}