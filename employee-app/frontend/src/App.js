import React, { useState } from "react";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <h1>Employee Management System</h1>
      <AddEmployee setRefresh={setRefresh} />
      <EmployeeList refresh={refresh} setRefresh={setRefresh} />
    </div>
  );
}

export default App;