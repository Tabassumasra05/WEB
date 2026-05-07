import React, { useEffect, useState } from "react";
import axios from "axios";

function EmployeeList({ refresh, setRefresh }) {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const fetchData = () => {
    axios.get("http://localhost:5000/employees")
      .then(res => setData(res.data));
  };

  useEffect(() => {
    fetchData();
  }, [refresh]);

  const deleteEmp = (id) => {
    axios.delete(`http://localhost:5000/employees/${id}`)
      .then(() => setRefresh(prev => !prev));
  };

  const startEdit = (emp) => {
    setEditId(emp._id);
    setEditData(emp);
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const saveEdit = () => {
    axios.put(`http://localhost:5000/employees/${editId}`, editData)
      .then(() => {
        setEditId(null);
        setRefresh(prev => !prev);
      });
  };

  const searchEmp = () => {
    axios.get(`http://localhost:5000/search/${search}`)
      .then(res => setData(res.data));
  };

  return (
    <div>
      <h2>Employees</h2>

      <input placeholder="Search" onChange={(e) => setSearch(e.target.value)} />
      <button onClick={searchEmp}>Search</button>

      {data.map(emp => (
        <div key={emp._id}>
          {editId === emp._id ? (
            <>
              <input name="name" value={editData.name} onChange={handleEditChange} />
              <input name="department" value={editData.department} onChange={handleEditChange} />
              <input name="salary" value={editData.salary} onChange={handleEditChange} />
              <input name="email" value={editData.email} onChange={handleEditChange} />
              <button onClick={saveEdit}>Save</button>
            </>
          ) : (
            <>
              <p>{emp.name} | {emp.department} | {emp.salary} | {emp.email}</p>
              <button onClick={() => startEdit(emp)}>Edit</button>
              <button onClick={() => deleteEmp(emp._id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default EmployeeList;