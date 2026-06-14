import { useNavigate } from "react-router-dom";

function Reports({ students = [] }) {
  const navigate = useNavigate();

  const totalStudents = students.length;

  const totalCourses = [
    ...new Set(
      students.map((student) => student.course)
    ),
  ].length;

  const maleStudents = students.filter(
    (student) => student.gender === "Male"
  ).length;

  const femaleStudents = students.filter(
    (student) => student.gender === "Female"
  ).length;

  return (
    <div className="reports-container">

      <div className="reports-top">
        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ⬅ Back to Dashboard
        </button>
      </div>

      <div className="reports-header">
        <h1>📊 Student Reports</h1>

        <p>
          View complete student statistics and records.
        </p>
      </div>

      <div className="reports-grid">

        <div className="report-card">
          <div className="report-icon">👨‍🎓</div>
          <h2>{totalStudents}</h2>
          <p>Total Students</p>
        </div>

        <div className="report-card">
          <div className="report-icon">🎓</div>
          <h2>{totalCourses}</h2>
          <p>Total Courses</p>
        </div>

        <div className="report-card">
          <div className="report-icon">👦</div>
          <h2>{maleStudents}</h2>
          <p>Male Students</p>
        </div>

        <div className="report-card">
          <div className="report-icon">👧</div>
          <h2>{femaleStudents}</h2>
          <p>Female Students</p>
        </div>

      </div>

      <div className="reports-table-card">

        <h2>📋 Student Records</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll No</th>
              <th>Course</th>
              <th>Email</th>
              <th>Gender</th>
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.roll}</td>
                  <td>{student.course}</td>
                  <td>{student.email}</td>
                  <td>{student.gender}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">
                  No Students Available
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

    </div>
  );
}

export default Reports;