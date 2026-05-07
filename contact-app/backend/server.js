const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Contact = require("./models/Contact");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/contactdb")
  .then(() => console.log("MongoDB Connected"));

app.post("/contacts", async (req, res) => {
  const c = new Contact(req.body);
  await c.save();
  res.send("Added");
});

app.get("/contacts", async (req, res) => {
  const data = await Contact.find();
  res.json(data);
});

app.delete("/contacts/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

app.put("/contacts/:id", async (req, res) => {
  await Contact.findByIdAndUpdate(req.params.id, req.body);
  res.send("Updated");
});

app.get("/search/:key", async (req, res) => {
  const result = await Contact.find({
    name: { $regex: req.params.key, $options: "i" }
  });
  res.json(result);
});

app.listen(5000, () => console.log("Server running"));