const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Attendance = require("./models/Attendance");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/attendancedb")
  .then(() => console.log("MongoDB Connected"));

/* ADD */
app.post("/attendance", async (req, res) => {
  const data = new Attendance(req.body);
  await data.save();
  res.send("Attendance Added");
});

/* GET */
app.get("/attendance", async (req, res) => {
  const data = await Attendance.find();
  res.json(data);
});

app.listen(5000, () => console.log("Server running"));