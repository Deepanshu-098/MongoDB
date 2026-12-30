
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true }
});

const Student = mongoose.model("Student", studentSchema);

// POST - Add student
app.post("/students", async (req, res) => {
    const student = await Student.create(req.body);
    res.status(201).json(student);
});

// GET - Display all students
app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// PUT - Update student
app.put("/students/:id", async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        { $set: req.body },
        { new: true, runValidators: true }
    );
    if (!student)
        return res.status(404).json({ message: "Student not found" });

    res.json(student);
});

// DELETE - Delete student
app.delete("/students/:id", async (req, res) => {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student)
        return res.status(404).json({ message: "Student not found" });

    res.json({ message: "Student deleted successfully" });
});

// Error handling
app.use((err, req, res, next) => {
    res.status(400).json({ error: err.message });
});

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully");
    app.listen(process.env.PORT || 3000, () => {
        console.log("Server running on port 3000");
    });
})
.catch(err => console.log(err.message));


