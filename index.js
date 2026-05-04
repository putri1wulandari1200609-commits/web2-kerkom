const express = require("express");
const app = express();
app.use(express.json());

let tasks = [];

// CREATE TASK (POST)
app.post("/tasks", (req, res) => {
  const task = req.body;
  tasks.push(task);
  res.status(201).json(task);
});

app.listen(3000, () => console.log("Server jalan"));