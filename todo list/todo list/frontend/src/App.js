import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");

  const API = "http://localhost:5000/tasks";

  // Fetch tasks
  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async () => {
    if (!taskName) return;
    await axios.post(API, { taskName });
    setTaskName("");
    fetchTasks();
  };

  // Toggle complete
  const toggleTask = async (id, status) => {
    await axios.put(`${API}/${id}`, { status: !status });
    fetchTasks();
  };

  // Delete task
  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  return (
  <div className="container">
    <h2>My To-Do List</h2>

    <div className="input-section">
      <input
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        placeholder="Enter a task..."
      />
      <button onClick={addTask}>Add</button>
    </div>

    <ul>
      {tasks.map((task) => (
        <li key={task._id}>
          <span
            onClick={() => toggleTask(task._id, task.status)}
            className={task.status ? "completed" : ""}
            style={{ cursor: "pointer" }}
          >
            {task.taskName}
          </span>

          <button
            className="delete-btn"
            onClick={() => deleteTask(task._id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  </div>
);
}

export default App;