const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express(); // ⚠️ QUAN TRỌNG

app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/todoDB");

// Model
const Todo = mongoose.model("Todo", {
    title: String,
    completed: Boolean
});

// GET
app.get("/todos", async (req, res) => {
    const todos = await Todo.find();
    res.json(todos);
});

// POST
app.post("/todos", async (req, res) => {
    const todo = new Todo({
        title: req.body.title,
        completed: false
    });
    await todo.save();
    res.json(todo);
});

// PUT
app.put("/todos/:id", async (req, res) => {
    await Todo.findByIdAndUpdate(req.params.id, {
        completed: req.body.completed
    });
    res.json({ message: "Updated" });
});

// DELETE
app.delete("/todos/:id", async (req, res) => {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

app.listen(5500, () => {
    console.log("Server running at http://localhost:5500");
});