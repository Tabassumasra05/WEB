import React, { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {

  const [user, setUser] = useState(null);

  return (
    <div>

      <h1>User Authentication System</h1>

      {!user ? (
        <>
          <Register />
          <Login setUser={setUser} />
        </>
      ) : (
        <Dashboard user={user} />
      )}

    </div>
  );
}

export default App;