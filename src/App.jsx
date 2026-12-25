import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("General");
  const [tasks, setTasks] = useState([
    { id: 1, name: "Task 1", priority: "Medium", category: "General", completed: false },
    { id: 2, name: "Task 2", priority: "Medium", category: "General", completed: false },
    { id: 3, name: "Task 3", priority: "High", category: "Work", completed: false }
  ]);

  const addTask = () => {
    if (!task.trim()) {
      alert("Please enter a task!");
      return;
    }
    setTasks((current) => [
      ...current,
      {
        id: Date.now(),
        name: task.trim(),
        priority,
        category,
        completed: false
      }
    ]);
    setTask("");
  };

  const completeTask = (id) => {
    setTasks((current) =>
      current.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((current) => current.filter((item) => item.id !== id));
  };

  const clearTasks = () => {
    if (tasks.length && window.confirm("Are you sure you want to clear all tasks?")) {
      setTasks([]);
    }
  };

  const completedCount = tasks.filter((item) => item.completed).length;
  const progress = tasks.length ? (completedCount / tasks.length) * 100 : 0;

  return (
    <main className="app-container">
      <header className="header">
        <h1>Task<span>Buddy</span></h1>
        <p>Your friendly task manager</p>
      </header>

      <section className="task-input-area" aria-label="Add a task">
        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(event) => setTask(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") addTask();
          }}
          aria-label="Task name"
        />
        <button className="add-btn" onClick={addTask}>Add Task</button>

        <select value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Priority">
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Category">
          <option value="General">General</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Study">Study</option>
        </select>
      </section>

      <section className="task-list" aria-label="Tasks">
        {tasks.map((item) => (
          <article className={`task-item ${item.completed ? "completed" : ""}`} key={item.id}>
            <div className="task-details">
              <span>{item.name}</span>
              <small>({item.priority}, {item.category})</small>
            </div>
            <div className="task-actions">
              <button className="complete-btn" onClick={() => completeTask(item.id)}>
                {item.completed ? "Undo" : "Complete"}
              </button>
              <button className="delete-btn" onClick={() => deleteTask(item.id)}>Delete</button>
            </div>
          </article>
        ))}

        {tasks.length === 0 && (
          <p className="empty-message">No tasks available. Add a new task!</p>
        )}
      </section>

      <section className="progress-section" aria-label="Task progress">
        <p>{completedCount} of {tasks.length} tasks completed</p>
        <div
          className="progress-bar"
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </section>

      <div className="clear-section">
        <button className="clear-btn" onClick={clearTasks}>Clear All Tasks</button>
      </div>
    </main>
  );
}

export default App;
