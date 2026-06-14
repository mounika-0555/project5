import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Attendance({ students = [] }) {
  const navigate = useNavigate();

  const [attendance, setAttendance] = useState({});

  const handleAttendance = (id, status) => {
    setAttendance({
      ...attendance,
      [id]: status,
    });
  };

  const presentCount = Object.values(attendance).filter(
    (status) => status === "Present"
  ).length;

  const absentCount = Object.values(attendance).filter(
    (status) => status === "Absent"
  ).length;

  return (
    <div className="attendance-container">

      {/* Back Button */}

      <div className="attendance-top">
        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ⬅ Back to Dashboard
        </button>
      </div>

      {/* Header */}

      <div className="attendance-header">
        <h1>📅 Attendance Dashboard</h1>

        <p>
          Mark and manage student attendance records.
        </p>
      </div>

      {/* Statistics Cards */}

      <div className="attendance-stats">

        <div className="attendance-card">
          <h2>{students.length}</h2>
          <p>Total Students</p>
        </div>

        <div className="attendance-card">
          <h2>{presentCount}</h2>
          <p>Present</p>
        </div>

        <div className="attendance-card">
          <h2>{absentCount}</h2>
          <p>Absent</p>
        </div>

      </div>

      {/* Attendance Table */}

      <div className="attendance-table-card">

        <h2>📋 Attendance Records</h2>

        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Course</th>
              <th>Attendance</th>
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (
              students.map((student, index) => (
                <tr key={student.id}>

                  <td>{index + 1}</td>

                  <td>{student.name}</td>

                  <td>{student.course}</td>

                  <td>
                    <select
                      className="attendance-select"
                      value={
                        attendance[student.id] || ""
                      }
                      onChange={(e) =>
                        handleAttendance(
                          student.id,
                          e.target.value
                        )
                      }
                    >
                      <option value="">
                        Select
                      </option>

                      <option value="Present">
                        Present
                      </option>

                      <option value="Absent">
                        Absent
                      </option>
                    </select>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">
                  No Student Records Available
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

    </div>
  );
}

export default Attendance;