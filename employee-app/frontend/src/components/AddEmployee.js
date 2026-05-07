import React, { useState } from "react";
import axios from "axios";

function AddEmployee({ setRefresh }) {
  const [emp, setEmp] = useState({
    name: "",
    department: "",
    salary: "",
    email: ""
  });

  const handleChange = (e) => {
    setEmp({ ...emp, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    axios.post("http://localhost:5000/employees", emp)
      .then(() => {
        alert("Added");
        setEmp({ name: "", department: "", salary: "", email: "" });
        setRefresh(prev => !prev);
      });
  };

  return (
    <div>
      <h2>Add Employee</h2>
      <input name="name" placeholder="Name" value={emp.name} onChange={handleChange} />
      <input name="department" placeholder="Department" value={emp.department} onChange={handleChange} />
      <input name="salary" placeholder="Salary" value={emp.salary} onChange={handleChange} />
      <input name="email" placeholder="Email" value={emp.email} onChange={handleChange} />
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddEmployee;