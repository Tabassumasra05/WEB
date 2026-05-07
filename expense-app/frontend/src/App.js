import React, { useState } from "react";
import AddExpense from "./components/AddExpense";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <h1>Expense Tracker</h1>
      <AddExpense setRefresh={setRefresh} />
      <ExpenseList refresh={refresh} setRefresh={setRefresh} />
    </div>
  );
}

export default App;