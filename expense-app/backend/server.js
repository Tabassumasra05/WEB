const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Expense = require("./models/Expense");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/expensedb")
  .then(() => console.log("MongoDB Connected"));

/* ADD */
app.post("/expenses", async (req, res) => {
  const exp = new Expense(req.body);
  await exp.save();
  res.send("Added");
});

/* GET */
app.get("/expenses", async (req, res) => {
  const data = await Expense.find();
  res.json(data);
});

/* DELETE */
app.delete("/expenses/:id", async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

app.listen(5000, () => console.log("Server running"));