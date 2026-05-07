import React, { useState } from "react";
import axios from "axios";

function AddAttendance({ setRefresh }) {

  const [attendance, setAttendance] = useState({
    studentName: "",
    date: "",
    status: ""
  });

  const handleChange = (e) => {
    setAttendance({
      ...attendance,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    axios.post("http://localhost:5000/attendance", attendance)
      .then(() => {
        alert("Attendance Added");

        setAttendance({
          studentName: "",
          date: "",
          status: ""
        });

        setRefresh(prev => !prev);
      });
  };

  return (
    <div>
      <h2>Mark Attendance</h2>

      <input
        name="studentName"
        placeholder="Student Name"
        value={attendance.studentName}
        onChange={handleChange}
      />

      <input
        type="date"
        name="date"
        value={attendance.date}
        onChange={handleChange}
      />

      <input
        name="status"
        placeholder="Present / Absent"
        value={attendance.status}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddAttendance;