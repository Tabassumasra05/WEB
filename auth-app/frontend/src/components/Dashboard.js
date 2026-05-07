import React from "react";

function Dashboard({ user }) {

  return (
    <div>

      <h2>Protected Dashboard</h2>

      <p>Welcome {user}</p>

    </div>
  );
}

export default Dashboard;