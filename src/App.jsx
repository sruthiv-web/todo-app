
import { useState, useEffect } from "react";
import Header from "./Header";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleAddTask() {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  }

  function handleDeleteTask(id) {
    const updatedTasks = tasks.filter(
      (item) => item.id !== id
    );

    setTasks(updatedTasks);

    if (editingId === id) {
      setEditingId(null);
      setTask("");
    }
  }

  function handleToggleTask(id) {
    const updatedTasks = tasks.map((item) =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    );

    setTasks(updatedTasks);
  }

  function handleEditTask(item) {
    setTask(item.text);
    setEditingId(item.id);
  }

  function handleUpdateTask() {
    if (task.trim() === "") return;

    const updatedTasks = tasks.map((item) =>
      item.id === editingId
        ? { ...item, text: task.trim() }
        : item
    );

    setTasks(updatedTasks);
    setTask("");
    setEditingId(null);
  }

  function handleCancelEdit() {
    setTask("");
    setEditingId(null);
  }
  const filteredTasks = tasks.filter((item) => {
    if (filter === "pending") {
      return !item.completed;
    }

    if (filter === "completed") {
      return item.completed;
    }

    return true;
  });

  const totalTasks = tasks.length;

  const completedCount = tasks.filter(
    (item) => item.completed
  ).length;

  const pendingCount = tasks.filter(
    (item) => !item.completed
  ).length;

  function handleClearAll() {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete all tasks?"
    );

    if (confirmDelete) {
      setTasks([]);
    }
  }
  return (
    <div className="todo-container">
      <Header title="My To-do App" />

      <p>Manage your daily tasks</p>

      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button
        onClick={
          editingId !== null
            ? handleUpdateTask
            : handleAddTask
        }
      >
        {editingId !== null ? "Save" : "Add Task"}
      </button>

      {editingId !== null && (
        <button onClick={handleCancelEdit}>
          Cancel
        </button>
      )}


      <h2>My Tasks</h2>
      <p>Total Tasks: {totalTasks}</p>

      <p>Completed Tasks: {completedCount}</p>

      <p>Pending Tasks: {pendingCount}</p>
      
      <div>
        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button onClick={() => setFilter("pending")}>
          Pending
        </button>

        <button onClick={() => setFilter("completed")}>
          Completed
        </button>
      </div>
      <ul>
        {filteredTasks.map((item) => (<li key={item.id}>
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => handleToggleTask(item.id)}
          />

          <span
            style={{
              textDecoration: item.completed
                ? "line-through"
                : "none"
            }}
          >
            {item.text}
          </span>

          <button onClick={() => handleEditTask(item)}>
            Edit
          </button>

          <button onClick={() => handleDeleteTask(item.id)}>
            Delete
          </button>
        </li>
        ))}
      </ul>
      <button onClick={handleClearAll}>
        Clear All Tasks
      </button>
    </div>
  );
}

export default App;
