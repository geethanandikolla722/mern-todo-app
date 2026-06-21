import { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [darkMode, setDarkMode] = useState(
  localStorage.getItem("darkMode") === "true"
);
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);
useEffect(() => {
  localStorage.setItem("darkMode", darkMode);
}, [darkMode]);
  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);
  };

const addTask = async () => {
  if (!title.trim()) {
  toast.warning("Please enter a task!");
  return;
}

  try {
    await axios.post("http://localhost:5000/tasks", {
      title,
      priority,
      dueDate,
    });

    setTitle("");
    setPriority("Medium");
    setDueDate("");
    toast.success("Task added successfully!");
    fetchTasks();
  } catch (error) {
    toast.error("Failed to add task");
    console.log(error);
  }
};

  const deleteTask = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/tasks/${id}`);
    toast.success("Task deleted successfully!");
    fetchTasks();
  } catch (error) {
    toast.error("Failed to delete task");
    console.log(error);
  }
};

const toggleComplete = async (task) => {
  try {
    await axios.put(
      `http://localhost:5000/tasks/${task._id}`,
      {
        completed: !task.completed,
      }
    );
    toast.success("Task status updated!");
    fetchTasks();
  } catch (error) {
    toast.error("Failed to update task");
    console.log(error);
  }
};
const startEdit = (task) => {
  setEditId(task._id);
  setEditTitle(task.title);
};
const saveEdit = async (id) => {
  if (!editTitle.trim()) {
    toast.warning("Task cannot be empty!");
    return;
  }

  try {
    await axios.put(`http://localhost:5000/tasks/${id}`, {
      title: editTitle,
    });
    toast.success("Task updated successfully!");
    setEditId(null);
    setEditTitle("");
    fetchTasks();
  } catch (error) {
    toast.error("Failed to update task");
    console.log(error);
  }
};
const completedTasks = tasks.filter(
  (task) => task.completed
).length;

const progress =
  tasks.length === 0
    ? 0
    : Math.round((completedTasks / tasks.length) * 100);
  const pendingTasks = tasks.length - completedTasks;
  return (
  <div
    className="container d-flex justify-content-center align-items-center"
    style={{ minHeight: "100vh" }}
  >
    <div
      className="card shadow p-4"
      style={{ width: "100%", maxWidth: "1100px", borderRadius: "20px",backgroundColor: darkMode ? "#1e1e1e" : "white",
  color: darkMode ? "white" : "black" }}
    >
      <h1
  className="text-center text-primary mb-5"
  style={{
    fontWeight: "700",
    letterSpacing: "1px"
  }}
>
  📝 My To-Do List
</h1>
<button
  className="btn btn-dark btn-sm mb-3"
  onClick={() => setDarkMode(!darkMode)}
  style={{
    width: "140px",
    height: "40px",
    fontSize: "14px"
  }}
>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>

<div className="row g-2 mb-4">
 <div className="col-md-4">
  <input
    type="text"
    className={`form-control me-3 ${darkMode ? "dark-placeholder" : ""}`}
    placeholder="Enter task..."
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    style={{
      backgroundColor: darkMode ? "#2d2d2d" : "white",
      color: darkMode ? "white" : "black",
      border: darkMode ? "1px solid #555" : "",
      caretColor: darkMode ? "white" : "black",
      height: "45px",
      fontSize: "20px"
    }}
  />
</div>

<div className="col-md-2">
  <select
    className="form-select"
    value={priority}
    onChange={(e) => setPriority(e.target.value)}
    style={{
      height: "45px",
      backgroundColor: darkMode ? "#2d2d2d" : "white",
      color: darkMode ? "white" : "black"
    }}
  >
    <option>High</option>
    <option>Medium</option>
    <option>Low</option>
  </select>
</div>
<div className="col-md-3">
  <input
    type="date"
    className="form-control"
    value={dueDate}
    onChange={(e) => setDueDate(e.target.value)}
    style={{
      height: "45px",
      backgroundColor: darkMode ? "#2d2d2d" : "white",
      color: darkMode ? "white" : "black",
      border: darkMode ? "1px solid #555" : ""
    }}
  />
</div>
<div className="col-md-3">
  <button
    className="btn btn-primary w-100"
    onClick={addTask}
    style={{
      height: "45px",
      fontSize: "18px",
      fontWeight: "500"
    }}
  >
    Add Task
  </button>
</div>
</div>
<input
  type="text"
  className={`form-control mb-3 ${darkMode ? "dark-placeholder" : ""}`}
  placeholder="🔍 Search tasks..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
      style={{
  backgroundColor: darkMode ? "#2d2d2d" : "white",
  color: darkMode ? "#ffffff" : "#000000",
  border: darkMode ? "1px solid #555" : "",
  }}
/>

      <div className="list-group mb-4">
        {tasks
  .filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  )
  .sort((a, b) => {
    const priorityOrder = {
      High: 1,
      Medium: 2,
      Low: 3
    };

    return priorityOrder[a.priority] - priorityOrder[b.priority];
  })
  .map((task) => (
          <div
  key={task._id}
  className="list-group-item d-flex justify-content-between align-items-center mb-3 shadow"
  style={{
  borderRadius: "15px",
  borderLeft:
    task.priority === "High"
      ? "6px solid red"
      : task.priority === "Medium"
      ? "6px solid orange"
      : "6px solid green",
  padding: "18px",
  backgroundColor: darkMode ? "#2d2d2d" : "#ffffff",
  color: darkMode ? "white" : "black",
  transition: "all 0.3s ease"
}}
>
  {editId === task._id ? (
    <input
      type="text"
      className="form-control"
      value={editTitle}
      onChange={(e) => setEditTitle(e.target.value)}
    />
  ) : (
    <div>
      <span
        style={{
    textDecoration: task.completed ? "line-through" : "none",
    color: task.completed
      ? "#4ade80"
      : darkMode
      ? "white"
      : "black",
    fontWeight: "700",
    fontSize: "18px",
    display: "block",
    marginBottom: "5px"
  }}
      >
        {task.priority === "High" && "🔴 "}
        {task.priority === "Medium" && "🟡 "}
        {task.priority === "Low" && "🟢 "}
        {task.title}
      </span>

      {task.dueDate && (
       <small
  style={{
    color: darkMode ? "#cccccc" : "#666",
    fontSize: "14px",
    display: "block"
  }}
>
          📅 Due: {new Date(task.dueDate).toLocaleDateString()}
        </small>
      )}
    </div>
  )}
{task.dueDate &&
  new Date(task.dueDate) < new Date() &&
  !task.completed && (
    <small
      style={{
        color: "red",
        fontWeight: "bold",
        display: "block"
      }}
    >
      ⚠️ Overdue
    </small>
)}
  <div className="d-flex flex-wrap gap-2 justify-content-end">
    {editId === task._id ? (
      <button
        className="btn btn-primary btn-sm"
        onClick={() => saveEdit(task._id)}
      >
        💾 Save
      </button>
    ) : (
      <button
        className="btn btn-warning btn-sm px-3"
        onClick={() => startEdit(task)}
      >
        ✏️ Edit
      </button>
    )}

    <button
      className="btn btn-success btn-sm px-3"
      onClick={() => toggleComplete(task)}
    >
      {task.completed ? "↩️ Undo" : "✅ Done"}
    </button>

    <button
      className="btn btn-danger btn-sm px-3"
      onClick={() => deleteTask(task._id)}
    >
      🗑️ Delete
    </button>
  </div>
</div>
        ))}
      </div>
<div className="mb-4">
  <h5
  className="text-center mb-3"
  style={{ fontWeight: "600" }}
>
  📊 Progress: {progress}%
</h5>

  <div
  className="progress"
  style={{
    height: "25px",
    borderRadius: "15px"
  }}
>
    <div
      className="progress-bar bg-success"
      style={{ width: `${progress}%` }}
    >
      {progress}%
    </div>
  </div>
</div>
      <div
  className="text-center mt-4 text-primary"
  style={{
    fontSize: "18px",
    fontWeight: "600"
  }}
>
  📋 {tasks.length} Tasks | ✅ {
    tasks.filter(task => task.completed).length
  } Completed
</div>
<ToastContainer
position="top-right"
  autoClose={3000}
  hideProgressBar={false}
  newestOnTop={true}
  closeOnClick
  pauseOnHover
/>
      </div>
    </div>
);
}

export default App;