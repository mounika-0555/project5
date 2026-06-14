import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import AddStudent from "./pages/Addstudent";
import Attendance from "./pages/Attendance";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const savedStudents =
      JSON.parse(localStorage.getItem("students")) || [];

    setStudents(savedStudents);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );
  }, [students]);

  return (
    <div>
      <Navbar />

      <main className="full-content">
        <Routes>
          <Route
            path="/"
            element={<Dashboard students={students} />}
          />

          <Route
            path="/students"
            element={
              <Students
                students={students}
                setStudents={setStudents}
              />
            }
          />

          <Route
            path="/addstudent"
            element={
              <AddStudent
                students={students}
                setStudents={setStudents}
              />
            }
          />

          <Route
            path="/attendance"
            element={<Attendance students={students} />}
          />

          <Route
            path="/reports"
            element={<Reports students={students} />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;