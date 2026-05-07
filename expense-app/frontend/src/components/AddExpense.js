import React, { useState } from "react";
import axios from "axios";

function AddExpense({ setRefresh }) {
  const [exp, setExp] = useState({
    title: "",
    amount: "",
    category: "",
    date: ""
  });

  const handleChange = (e) => {
    setExp({ ...exp, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    axios.post("http://localhost:5000/expenses", exp)
      .then(() => {
        alert("Expense Added");
        setExp({ title: "", amount: "", category: "", date: "" });
        setRefresh(prev => !prev);
      });
  };

  return (
    <div>
      <h2>Add Expense</h2>
      <input name="title" placeholder="Title" value={exp.title} onChange={handleChange} />
      <input name="amount" placeholder="Amount" value={exp.amount} onChange={handleChange} />
      <input name="category" placeholder="Category" value={exp.category} onChange={handleChange} />
      <input name="date" type="date" value={exp.date} onChange={handleChange} />
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddExpense;