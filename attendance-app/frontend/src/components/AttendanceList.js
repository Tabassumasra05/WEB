import React, { useEffect, useState } from "react";
import axios from "axios";

function AttendanceList({ refresh }) {

  const [data, setData] = useState([]);

  const fetchData = () => {
    axios.get("http://localhost:5000/attendance")
      .then(res => setData(res.data));
  };

  useEffect(() => {
    fetchData();
  }, [refresh]);

  return (
    <div>
      <h2>Attendance History</h2>

      {data.map((item) => (
        <div key={item._id}>
          <p>
            {item.studentName} |
            {item.date} |
            {item.status}
          </p>
        </div>
      ))}
    </div>
  );
}

export default AttendanceList;