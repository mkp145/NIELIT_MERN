import "../Pages/Dashboard.css";

export default function StudentCard({ student }) {

  return (
    <div className="student-card">

      <img
        src={
          student?.profileImage && student.profileImage !== ""
            ? student.profileImage
            : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                student.fullName
              )}&background=04547C&color=fff&size=400`
        }
        alt={student.fullName}
        className="student-card-image"
      />

      <h2>{student.fullName}</h2>

      <p className="student-role">
        Student
      </p>

      <div className="student-details">

        <div>
          <span>Roll No</span>
          <h4>{student.rollNo}</h4>
        </div>

        <div>
          <span>Department</span>
          <h4>{student.department}</h4>
        </div>

        <div>
          <span>Programme</span>
          <h4>{student.programme}</h4>
        </div>

        <div>
          <span>Semester</span>
          <h4>{student.semester}</h4>
        </div>

      </div>

    </div>
  );
}