import { Link } from "react-router-dom";

function Dashboard({ students }) {
  const boys = students.filter(
    (s) => s.gender === "Male"
  ).length;

  const girls = students.filter(
    (s) => s.gender === "Female"
  ).length;

  const courses = [
    ...new Set(students.map((s) => s.course)),
  ].length;

  return (
    <div className="dashboard">

      {/* HERO SECTION */}
      <div className="hero-banner">
        <h1>🎓 Welcome Back, Admin</h1>
        <p>
          Manage students efficiently with your
          smart dashboard.
        </p>
      </div>

      {/* STATISTICS */}
      <div className="stats-grid">

        <div className="stat-box">
          <div className="stat-icon">👨‍🎓</div>
          <h2>{students.length}</h2>
          <p>Total Students</p>
        </div>

        <div className="stat-box">
          <div className="stat-icon">📚</div>
          <h2>{courses}</h2>
          <p>Courses</p>
        </div>

        <div className="stat-box">
          <div className="stat-icon">👦</div>
          <h2>{boys}</h2>
          <p>Boys</p>
        </div>

        <div className="stat-box">
          <div className="stat-icon">👧</div>
          <h2>{girls}</h2>
          <p>Girls</p>
        </div>

      </div>

      {/* RECENT + ACTIONS */}
      <div className="dashboard-bottom">

        <div className="recent-card">
          <h2>🆕 Recent Students</h2>

          {students.length === 0 ? (
            <p>No Students Added</p>
          ) : (
            students
              .slice(-5)
              .reverse()
              .map((student) => (
                <div
                  className="student-item"
                  key={student.id}
                >
                  <div className="avatar">
                    {student.name
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <div>
                    <h3>{student.name}</h3>
                    <p>{student.course}</p>
                  </div>
                </div>
              ))
          )}
        </div>

        <div className="action-card">
          <h2>⚡ Quick Actions</h2>

          <Link
            to="/addstudent"
            className="action-btn"
          >
            ➕ Add Student
          </Link>

          <Link
            to="/reports"
            className="action-btn"
          >
            📊 View Reports
          </Link>

          <Link
            to="/attendance"
            className="action-btn"
          >
            📅 Attendance
          </Link>

          <Link
            to="/settings"
            className="action-btn"
          >
            ⚙️ Settings
          </Link>
        </div>

      </div>

      {/* NOTIFICATIONS */}
      <div
        className="recent-card"
        style={{ marginTop: "25px" }}
      >
        <h2>📢 Notifications</h2>

        <div className="student-item">
          <p>
            ✅ Dashboard loaded successfully.
          </p>
        </div>

        <div className="student-item">
          <p>
            📚 Student records are synchronized.
          </p>
        </div>

        <div className="student-item">
          <p>
            🎯 Keep student information updated.
          </p>
        </div>

        <div className="student-item">
          <p>
            🚀 Welcome to Student Management
            System.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;