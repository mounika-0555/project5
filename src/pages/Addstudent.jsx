import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddStudent({ students, setStudents }) {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    roll: "",
    course: "",
    email: "",
    gender: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !data.name ||
      !data.roll ||
      !data.course ||
      !data.email ||
      !data.gender
    ) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      ...data,
    };

    const updatedStudents = [...students, newStudent];

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    alert("✅ Student Added Successfully");

    navigate("/students");
  };

  return (
    <div className="form-container">

      <button
        className="back-btn"
        onClick={() => navigate("/")}
      >
        ← Back to Dashboard
      </button>

      <div className="form-card">
        <h1>🎓 Add Student</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={data.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="roll"
            placeholder="Roll Number"
            value={data.roll}
            onChange={handleChange}
          />

          <select
            name="gender"
            value={data.gender}
            onChange={handleChange}
          >
            <option value="">
              Select Gender
            </option>

            <option value="Male">
              Male
            </option>

            <option value="Female">
              Female
            </option>
          </select>

          <input
            type="text"
            name="course"
            placeholder="Course"
            value={data.course}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={data.email}
            onChange={handleChange}
          />

          <button type="submit">
            ➕ Add Student
          </button>
        </form>
      </div>

    </div>
  );
}

export default AddStudent;