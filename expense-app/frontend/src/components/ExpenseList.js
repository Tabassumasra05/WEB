import React, { useEffect, useState } from "react";
import axios from "axios";

function ExpenseList({ refresh, setRefresh }) {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);

  const fetchData = () => {
    axios.get("http://localhost:5000/expenses")
      .then(res => {
        setData(res.data);

        // calculate total
        const sum = res.data.reduce((acc, curr) => acc + Number(curr.amount), 0);
        setTotal(sum);
      });
  };

  useEffect(() => {
    fetchData();
  }, [refresh]);

  const deleteExpense = (id) => {
    axios.delete(`http://localhost:5000/expenses/${id}`)
      .then(() => setRefresh(prev => !prev));
  };

  return (
    <div>
      <h2>Expenses</h2>

      <h3>Total: ₹ {total}</h3>

      {data.map(exp => (
        <div key={exp._id}>
          <p>
            {exp.title} | ₹{exp.amount} | {exp.category} | {exp.date}
          </p>
          <button onClick={() => deleteExpense(exp._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;