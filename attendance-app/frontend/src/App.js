import React, { useState } from "react";
import AddAttendance from "./components/AddAttendance";
import AttendanceList from "./components/AttendanceList";
import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <h1>Attendance Management System</h1>

      <AddAttendance setRefresh={setRefresh} />

      <AttendanceList refresh={refresh} />
    </div>
  );
}

export default App;