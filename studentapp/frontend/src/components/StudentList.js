import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentList({ refresh }) {
  const [students, setStudents] = useState([]);

  const fetchData = () => {
    axios.get("http://localhost:5000/students")
      .then(res => setStudents(res.data));
  };

  useEffect(() => {
    fetchData();
  }, [refresh]);

  const deleteStudent = (id) => {
    axios.delete(`http://localhost:5000/students/${id}`)
      .then(() => fetchData());
  };

  return (
    <div>
      <h2>Students</h2>
      {students.map((s) => (
        <div key={s._id}>
          <p>{s.name} | {s.roll} | {s.email} | {s.course}</p>
          <button onClick={() => deleteStudent(s._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;