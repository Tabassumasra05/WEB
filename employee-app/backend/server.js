const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Employee = require("./models/Employee");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/employeedb")
  .then(() => console.log("MongoDB Connected"));

/* ADD */
app.post("/employees", async (req, res) => {
  const emp = new Employee(req.body);
  await emp.save();
  res.send("Added");
});

/* GET */
app.get("/employees", async (req, res) => {
  const data = await Employee.find();
  res.json(data);
});

/* DELETE */
app.delete("/employees/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

/* UPDATE */
app.put("/employees/:id", async (req, res) => {
  await Employee.findByIdAndUpdate(req.params.id, req.body);
  res.send("Updated");
});

/* SEARCH */
app.get("/search/:key", async (req, res) => {
  const result = await Employee.find({
    name: { $regex: req.params.key, $options: "i" }
  });
  res.json(result);
});

app.listen(5000, () => console.log("Server running"));