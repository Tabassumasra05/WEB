const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema({
  name: String,
  rating: String,
  comments: String
});

module.exports = mongoose.model("Feedback", FeedbackSchema);