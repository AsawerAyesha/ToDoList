const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

let tasks = [];
let currentId = 1;

// Get all tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// Add new task
app.post("/tasks", (req, res) => {
    const task = { id: currentId++, text: req.body.text };
    tasks.push(task);
    res.json(task);
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter(task => task.id !== id);
    res.json({ message: "Deleted" });
});

// Edit task
app.put("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);
    if (task) task.text = req.body.text;
    res.json(task);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
