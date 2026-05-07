import React, { useState } from "react";

import axios from "axios";

function AddFeedback({ setRefresh }) {

  const [feedback, setFeedback] = useState({
    name: "",
    rating: "",
    comments: ""
  });

  const handleChange = (e) => {

    setFeedback({
      ...feedback,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = () => {

    axios.post("http://localhost:5000/feedback", feedback)
      .then(() => {

        alert("Feedback Submitted");

        setFeedback({
          name: "",
          rating: "",
          comments: ""
        });

        setRefresh(prev => !prev);

      });

  };

  return (
    <div>

      <h2>Submit Feedback</h2>

      <input
        name="name"
        placeholder="Name"
        value={feedback.name}
        onChange={handleChange}
      />

      <input
        name="rating"
        placeholder="Rating"
        value={feedback.rating}
        onChange={handleChange}
      />

      <input
        name="comments"
        placeholder="Comments"
        value={feedback.comments}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        Submit
      </button>

    </div>
  );
}

export default AddFeedback;