const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Student = require("./models/Student");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
  .then(() => console.log("MongoDB Connected"));

/* ADD */
app.post("/students", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send("Added");
});

/* GET */
app.get("/students", async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

/* DELETE */
app.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

app.listen(5000, () => console.log("Server running"));