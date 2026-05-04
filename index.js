const express = require("express");
const app = express();
app.use(express.json());

let tasks = [];

// CREATE TASK
app.post("/tasks", (req, res) => {
  const { task } = req.body;

  if (!task) {
    return res.status(400).json({ message: "Task tidak boleh kosong" });
  }

  tasks.push(task);
  res.status(201).json({
    message: "Task berhasil ditambahkan",
    data: task
  });
});

// READ TASK
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// DELETE TASK
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (id < 0 || id >= tasks.length) {
    return res.status(404).json({ message: "Task tidak ditemukan" });
  }

  tasks.splice(id, 1);
  res.status(200).json({ message: "Task berhasil dihapus" });
});

app.listen(3000, () => console.log("Server jalan"));