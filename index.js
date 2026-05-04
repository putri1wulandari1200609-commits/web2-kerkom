const express = require("express");
const app = express();
app.use(express.json());

let tasks = [];

// READ TASK
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// DELETE TASK
app.delete("/tasks/:id", (req, res) => {
  tasks.splice(req.params.id, 1);
  res.json({ message: "deleted" });
});

app.listen(3000, () => console.log("Server jalan"));