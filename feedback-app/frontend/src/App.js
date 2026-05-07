import React, { useState } from "react";

import AddFeedback from "./components/AddFeedback";
import FeedbackList from "./components/FeedbackList";

import "./App.css";

function App() {

  const [refresh, setRefresh] = useState(false);

  return (
    <div>

      <h1>Feedback Collection System</h1>

      <AddFeedback setRefresh={setRefresh} />

      <FeedbackList refresh={refresh} />

    </div>
  );
}

export default App;