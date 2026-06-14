import { useState } from "react";

function Students({ students, setStudents }) {
  const [search, setSearch] = useState("");

  const deleteStudent = (index) => {
    const updated = students.filter(
      (_, i) => i !== index
    );

    setStudents(updated);
  };

  const filtered = students.filter((student) =>
    student.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="page-title">Students</h1>

      <input
        className="search-box"
        type="text"
        placeholder="Search Student..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll No</th>
            <th>Course</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.roll}</td>
              <td>{student.course}</td>
              <td>{student.email}</td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteStudent(index)
                  }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Students;