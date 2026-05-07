import React, { useEffect, useState } from "react";

import axios from "axios";

function FeedbackList({ refresh }) {

  const [data, setData] = useState([]);

  const fetchData = () => {

    axios.get("http://localhost:5000/feedback")
      .then(res => setData(res.data));

  };

  useEffect(() => {

    fetchData();

  }, [refresh]);

  return (
    <div>

      <h2>All Feedbacks</h2>

      {data.map((item) => (

        <div key={item._id}>

          <p>
            <b>{item.name}</b> |
            Rating: {item.rating} |
            {item.comments}
          </p>

        </div>

      ))}

    </div>
  );
}

export default FeedbackList;