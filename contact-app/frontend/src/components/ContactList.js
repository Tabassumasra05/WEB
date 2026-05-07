import React, { useEffect, useState } from "react";
import axios from "axios";

function ContactList({ refresh, setRefresh }) {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const fetchData = () => {
    axios.get("http://localhost:5000/contacts")
      .then(res => setData(res.data));
  };

  useEffect(() => {
    fetchData();
  }, [refresh]);

  const deleteContact = (id) => {
    axios.delete(`http://localhost:5000/contacts/${id}`)
      .then(() => setRefresh(prev => !prev));
  };

  const startEdit = (c) => {
    setEditId(c._id);
    setEditData(c);
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const saveEdit = () => {
    axios.put(`http://localhost:5000/contacts/${editId}`, editData)
      .then(() => {
        setEditId(null);
        setRefresh(prev => !prev);
      });
  };

  const searchContact = () => {
    axios.get(`http://localhost:5000/search/${search}`)
      .then(res => setData(res.data));
  };

  return (
    <div>
      <h2>Contacts</h2>

      <input placeholder="Search" onChange={(e) => setSearch(e.target.value)} />
      <button onClick={searchContact}>Search</button>

      {data.map(c => (
        <div key={c._id}>
          {editId === c._id ? (
            <>
              <input name="name" value={editData.name} onChange={handleEditChange} />
              <input name="phone" value={editData.phone} onChange={handleEditChange} />
              <input name="email" value={editData.email} onChange={handleEditChange} />
              <input name="address" value={editData.address} onChange={handleEditChange} />
              <button onClick={saveEdit}>Save</button>
            </>
          ) : (
            <>
              <p>{c.name} | {c.phone} | {c.email} | {c.address}</p>
              <button onClick={() => startEdit(c)}>Edit</button>
              <button onClick={() => deleteContact(c._id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default ContactList;