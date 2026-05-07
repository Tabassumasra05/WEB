const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({
  name: String,
  department: String,
  salary: String,
  email: String
});

module.exports = mongoose.model("Employee", EmployeeSchema);