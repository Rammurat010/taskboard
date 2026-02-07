import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Home.css";

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

  const API_URL = "http://localhost:5000/api";

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/tasks`);
      setTasks(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch tasks. Please try again.");
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await axios.delete(`${API_URL}/tasks/${id}`);
        fetchTasks();
      } catch (err) {
        console.error("Error deleting task:", err);
        setError("Failed to delete task. Please try again.");
      }
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "completed":
        return <span className="status-badge status-completed">Completed</span>;
      case "in-progress":
        return (
          <span className="status-badge status-in-progress">In Progress</span>
        );
      default:
        return <span className="status-badge status-pending">Pending</span>;
    }
  };

  const filteredTasks =
    filterStatus === "all"
      ? tasks
      : tasks.filter((task) => task.status === filterStatus);

  if (loading) {
    return <div className="loading">Loading tasks...</div>;
  }

  return (
    <div className="home">
      <div className="home-header">
        <h2>All Tasks</h2>
        <div className="header-actions">
          <div className="filter-container">
            <label htmlFor="filterStatus">Filter by Status:</label>
            <select
              id="filterStatus"
              className="select-status"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Tasks</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <Link to="/add" className="btn btn-primary">
            ➕ Add New Task
          </Link>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {filteredTasks.length === 0 ? (
        <div className="no-tasks">
          <p>
            No tasks found.{" "}
            {filterStatus !== "all" && "Try changing the filter."}
          </p>
          <Link to="/add" className="btn btn-primary">
            Create Your First Task
          </Link>
        </div>
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map((task) => (
            <div key={task.id} className="task-card">
              <div className="task-header">
                <h3>{task.title}</h3>
                {getStatusBadge(task.status)}
              </div>
              <div className="task-body">
                <p className="task-description">
                  {task.description || "No description provided."}
                </p>
                <div className="task-meta">
                  <small>
                    Created: {new Date(task.created_at).toLocaleDateString()}
                  </small>
                  {task.updated_at !== task.created_at && (
                    <small>
                      Updated: {new Date(task.updated_at).toLocaleDateString()}
                    </small>
                  )}
                </div>
              </div>
              <div className="task-actions">
                <Link
                  to={`/edit/${task.id}`}
                  className="btn btn-warning btn-sm"
                >
                  ✏️ Edit
                </Link>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="btn btn-danger btn-sm"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
