require('dotenv').config({ path: __dirname + '/.env' });

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Employee = require('./models/Employee');

const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:3000"
}));

app.use(express.json());

// Test Route
app.get('/', (req, res) => {
    res.send("Employee Backend Working ✅");
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Get Employees
app.get('/employees', async (req, res) => {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
});

// Add Employee
app.post('/employees', async (req, res) => {
    const employee = new Employee(req.body);
    const saved = await employee.save();
    res.json(saved);
});

// Update Employee
app.put('/employees/:id', async (req, res) => {
    const updated = await Employee.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(updated);
});

// Delete Employee
app.delete('/employees/:id', async (req, res) => {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});