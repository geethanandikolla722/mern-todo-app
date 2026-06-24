import { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [darkMode, setDarkMode] = useState(
  localStorage.getItem("darkMode") === "true"
);
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Study");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);
useEffect(() => {
  localStorage.setItem("darkMode", darkMode);
}, [darkMode]);
  const fetchTasks = async () => {
    const res = await axios.get("https://mern-todo-backend-5etk.onrender.com/tasks");
    setTasks(res.data);
  };

const addTask = async () => {
  if (!title.trim()) {
  toast.warning("Please enter a task!");
  return;
}

  try {
    await axios.post("https://mern-todo-backend-5etk.onrender.com/tasks", {
      title,
      priority,
      dueDate,
      category,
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
    await axios.delete(`https://mern-todo-backend-5etk.onrender.com/tasks/${id}`);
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
      `https://mern-todo-backend-5etk.onrender.com/tasks/${task._id}`,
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
    await axios.put(`https://mern-todo-backend-5etk.onrender.com/tasks/${id}`, {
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
  className="container-fluid d-flex justify-content-center align-items-center"
  style={{
    minHeight: "100vh",
    background: darkMode
      ? "linear-gradient(135deg, #141e30, #243b55)"
      : "linear-gradient(135deg, #74ebd5, #9face6)"
  }}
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
  📋 Task Pilot
</h1>
<button
  className="btn btn-dark btn-sm mb-3"
  onClick={() => {
  localStorage.setItem("darkMode", !darkMode);
  setDarkMode(!darkMode);
}}
  style={{
    width: "140px",
    height: "40px",
    fontSize: "14px"
  }}
>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>

<div className="row g-2 mb-4">
 <div className="col-md-3">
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
      color: darkMode ? "white" : "black",
      border: darkMode ? "1px solid #555" : ""
    }}
  >
    <option>High</option>
    <option>Medium</option>
    <option>Low</option>
  </select>
</div>

<div className="col-md-2">
  <select
    className="form-select"
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    style={{
      height: "45px",
      backgroundColor: darkMode ? "#2d2d2d" : "white",
      color: darkMode ? "white" : "black",
      border: darkMode ? "1px solid #555" : ""
    }}
  >
    <option>Study</option>
    <option>Personal</option>
    <option>Work</option>
  </select>
</div>
<div className="col-md-2">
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
style={{
  height: "45px",
  fontSize: "18px",
  fontWeight: "600",
  borderRadius: "12px"
}}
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
<div className="d-flex justify-content-center mb-4">
  <select
    className="form-select"
    value={filter}
    onChange={(e) => setFilter(e.target.value)}
    style={{
      width: "250px",
      backgroundColor: darkMode ? "#2d2d2d" : "white",
      color: darkMode ? "white" : "black",
      border: darkMode ? "1px solid #555" : "",
      fontWeight: "500"
    }}
  >
    <option>All</option>
    <option>Completed</option>
    <option>Pending</option>
  </select>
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
  .filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  })
  .sort((a, b) => {
    const priorityOrder = {
      High: 3,
      Medium: 2,
      Low: 1,
    };

    return (
      priorityOrder[b.priority] -
      priorityOrder[a.priority]
    );
  })
  .map((task) => (
          <div
  key={task._id}
  className="list-group-item d-flex justify-content-between align-items-center mb-3 shadow task-card"
  style={{
  borderRadius: "20px",
  border: "none",
  padding: "20px",
  backgroundColor: darkMode ? "#2d2d2d" : "#ffffff",
  color: darkMode ? "white" : "black",
  transition: "all 0.3s ease",
  boxShadow: darkMode
    ? "0 4px 12px rgba(0,0,0,0.4)"
    : "0 4px 12px rgba(0,0,0,0.1)",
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
      <div className="mb-2">
  {task.category === "Study" && (
    <span className="badge bg-primary">📚 Study</span>
  )}

  {task.category === "Personal" && (
    <span className="badge bg-success">🏠 Personal</span>
  )}

  {task.category === "Work" && (
    <span className="badge bg-warning text-dark">💼 Work</span>
  )}
</div>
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
style={{
  borderRadius: "10px",
  fontWeight: "500"
}}
        onClick={() => startEdit(task)}
      >
        ✏️ Edit
      </button>
    )}

    <button
      className="btn btn-success btn-sm px-3"
style={{
  borderRadius: "10px",
  fontWeight: "500"
}}
      onClick={() => toggleComplete(task)}
    >
      {task.completed ? "↩️ Undo" : "✅ Done"}
    </button>

    <button
      className="btn btn-danger btn-sm px-3"
style={{
  borderRadius: "10px",
  fontWeight: "500"
}}
      onClick={() => deleteTask(task._id)}
    >
      🗑️ Delete
    </button>
  </div>
</div>
        ))}
      </div>
<div className="mb-4">
  <h5 className="text-center mb-3">
    🎯 Progress: {progress}%
  </h5>

  <div
    className="progress"
    style={{
      height: "30px",
      borderRadius: "20px",
      overflow: "hidden"
    }}
  >
    <div
      className="progress-bar progress-bar-striped progress-bar-animated bg-success"
      style={{
        width: `${progress}%`
      }}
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