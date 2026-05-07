const mongoose = require("mongoose");

const ContactSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  address: String
});

module.exports = mongoose.model("Contact", ContactSchema);