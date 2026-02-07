const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL database");
});

// Routes

// Get all tasks
app.get("/api/tasks", (req, res) => {
  const sql = "SELECT * FROM tasks ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching tasks:", err);
      res.status(500).json({ error: "Failed to fetch tasks" });
      return;
    }
    res.json(results);
  });
});

// Get single task
app.get("/api/tasks/:id", (req, res) => {
  const sql = "SELECT * FROM tasks WHERE id = ?";
  db.query(sql, [req.params.id], (err, results) => {
    if (err) {
      console.error("Error fetching task:", err);
      res.status(500).json({ error: "Failed to fetch task" });
      return;
    }
    if (results.length === 0) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json(results[0]);
  });
});

// Create task
app.post("/api/tasks", (req, res) => {
  const { title, description, status } = req.body;

  if (!title) {
    res.status(400).json({ error: "Title is required" });
    return;
  }

  const sql = "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)";
  db.query(
    sql,
    [title, description || "", status || "pending"],
    (err, result) => {
      if (err) {
        console.error("Error creating task:", err);
        res.status(500).json({ error: "Failed to create task" });
        return;
      }
      res.status(201).json({ id: result.insertId, title, description, status });
    },
  );
});

// Update task
app.put("/api/tasks/:id", (req, res) => {
  const { title, description, status } = req.body;

  const sql =
    "UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?";
  db.query(sql, [title, description, status, req.params.id], (err, result) => {
    if (err) {
      console.error("Error updating task:", err);
      res.status(500).json({ error: "Failed to update task" });
      return;
    }
    if (result.affectedRows === 0) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json({ message: "Task updated successfully" });
  });
});

// Delete task
app.delete("/api/tasks/:id", (req, res) => {
  const sql = "DELETE FROM tasks WHERE id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error("Error deleting task:", err);
      res.status(500).json({ error: "Failed to delete task" });
      return;
    }
    if (result.affectedRows === 0) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json({ message: "Task deleted successfully" });
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
