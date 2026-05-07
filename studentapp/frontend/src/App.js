import React, { useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <h1>Student Registration System</h1>
      <AddStudent setRefresh={setRefresh} />
      <StudentList refresh={refresh} />
    </div>
  );
}

export default App;