import React, { useState } from "react";
import AddContact from "./components/AddContact";
import ContactList from "./components/ContactList";
import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <h1>Contact Management</h1>
      <AddContact setRefresh={setRefresh} />
      <ContactList refresh={refresh} setRefresh={setRefresh} />
    </div>
  );
}

export default App;