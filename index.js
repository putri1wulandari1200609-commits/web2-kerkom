const express = require("express");
const app = express();

app.use(express.json());

let tasks = [];

// CREATE TASK
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title wajib diisi" });
  }

  const newTask = {
    id: Date.now(),
    title
  };

  tasks.push(newTask);

  res.status(201).json({
    message: "Task berhasil ditambahkan",
    data: newTask
  });
});

app.listen(3000, () => {
  console.log("Server jalan di port 3000");
});