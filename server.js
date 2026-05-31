const express = require("express");
const fs=require("fs");
const app = express();

app.use(express.json());

let students = [];

if (fs.existsSync("students.json")) {
    const data = fs.readFileSync("students.json", "utf8");
    students = JSON.parse(data);
}

// Home Route
app.get("/", (req, res) => {
    res.send("Server Running Successfully");
});

// Get Students
app.get("/students", (req, res) => {
    res.json(students);
});

// Add Student
app.post("/students", (req, res) => {

    const { name, age } = req.body;

    // Validation
    if (!name || !age) {
        return res.status(400).json({
            message: "Name and Age are required"
        });
    }

    const student = {
        id: students.length > 0
    ? students[students.length - 1].id + 1
    : 1,
        name,
        age
    };

    students.push(student);

    fs.writeFileSync(
    "students.json",
    JSON.stringify(students, null, 2)
    );

    res.status(201).json(
        {
        message: "Student Added",
        student
    }
);
});
// Delete Student
app.delete("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);

    students = students.filter(student => student.id !== id);

    fs.writeFileSync(
        "students.json",
        JSON.stringify(students, null, 2)
    );

    res.json({
        message: "Student Deleted"
    });
});
// Update Student
app.put("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);
    const { name, age } = req.body;

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = name;
    student.age = age;

    fs.writeFileSync(
        "students.json",
        JSON.stringify(students, null, 2)
    );

    res.json({
        message: "Student Updated",
        student
    });
});
// Server Port
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});