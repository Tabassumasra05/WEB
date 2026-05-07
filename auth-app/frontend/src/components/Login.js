import React, { useState } from "react";
import axios from "axios";

function Login({ setUser }) {

  const [data, setData] = useState({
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

    axios.post("http://localhost:5000/login", data)
      .then((res) => {

        if (res.data.success) {
          setUser(res.data.username);
        } else {
          alert(res.data);
        }

      });
  };

  return (
    <div>

      <h2>Login</h2>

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

      <button onClick={handleSubmit}>Login</button>

    </div>
  );
}

export default Login;