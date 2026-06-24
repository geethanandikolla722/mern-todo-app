const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Task = require("./models/Task");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("To-Do List Backend Running");
});

const PORT = process.env.PORT || 5000;
// Get all tasks
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// Add a task
app.post("/tasks", async (req, res) => {
  const task = new Task({
    title: req.body.title,
    priority: req.body.priority,
    dueDate: req.body.dueDate,
    category: req.body.category,
  });

  const savedTask = await task.save();
  res.json(savedTask);
});
//delete task
app.delete("/tasks/:id",async(req,res)=> {
  await
  Task.findByIdAndDelete(req.params.id);
  res.json({message:"Task deleted"});
});

app.put("/tasks/:id", async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(task);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});