const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

/* MongoDB Connection */
mongoose.connect("mongodb://127.0.0.1:27017/authdb")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* HOME ROUTE */
app.get("/", (req, res) => {
  res.send("Auth Server Running");
});

/* LOGIN GET ROUTE */
app.get("/login", (req, res) => {
  res.send("Login Route Working");
});

/* VIEW USERS */
app.get("/users", async (req, res) => {

  const users = await User.find();

  res.json(users);

});

/* REGISTER */
app.post("/register", async (req, res) => {

  const { username, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    username,
    email,
    password: hashedPassword
  });

  await user.save();

  res.send("Registered Successfully");
});

/* LOGIN */
app.post("/login", async (req, res) => {

  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.send("User not found");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (isMatch) {

    res.json({
      success: true,
      username: user.username
    });

  } else {

    res.send("Invalid Password");

  }
});

/* SERVER */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});