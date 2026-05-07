import React, { useState } from "react";
import axios from "axios";

function Register() {

  const [data, setData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {

    axios.post("http://localhost:5000/register", data)
      .then(() => {
        alert("Registered Successfully");

        setData({
          username: "",
          email: "",
          password: ""
        });
      });
  };

  return (
    <div>

      <h2>Register</h2>

      <input
        name="username"
        placeholder="Username"
        value={data.username}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={data.email}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={data.password}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Register</button>

    </div>
  );
}

export default Register;