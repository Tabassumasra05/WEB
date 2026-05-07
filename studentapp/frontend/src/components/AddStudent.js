import React, { useState } from "react";
import axios from "axios";

function AddStudent({ setRefresh }) {
  const [student, setStudent] = useState({
    name: "",
    roll: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    axios.post("http://localhost:5000/students", student)
      .then(() => {
        alert("Added");
        setStudent({ name: "", roll: "", email: "", course: "" });
        setRefresh(prev => !prev);
      });
  };

  return (
    <div>
      <h2>Add Student</h2>
      <input name="name" placeholder="Name" value={student.name} onChange={handleChange} />
      <input name="roll" placeholder="Roll" value={student.roll} onChange={handleChange} />
      <input name="email" placeholder="Email" value={student.email} onChange={handleChange} />
      <input name="course" placeholder="Course" value={student.course} onChange={handleChange} />
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddStudent;