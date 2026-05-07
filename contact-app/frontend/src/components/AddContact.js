import React, { useState } from "react";
import axios from "axios";

function AddContact({ setRefresh }) {
  const [contact, setContact] = useState({
    name: "",
    phone: "",
    email: "",
    address: ""
  });

  const handleChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    axios.post("http://localhost:5000/contacts", contact)
      .then(() => {
        alert("Added");
        setContact({ name: "", phone: "", email: "", address: "" });
        setRefresh(prev => !prev);
      });
  };

  return (
    <div>
      <h2>Add Contact</h2>
      <input name="name" placeholder="Name" value={contact.name} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={contact.phone} onChange={handleChange} />
      <input name="email" placeholder="Email" value={contact.email} onChange={handleChange} />
      <input name="address" placeholder="Address" value={contact.address} onChange={handleChange} />
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddContact;