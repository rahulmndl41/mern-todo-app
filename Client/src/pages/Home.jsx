import { useState } from "react";
import { Link } from "react-router-dom";
import TodoItem from "../components/TodoItem";

function Home({ todos, loading, error, onToggle, onDelete }) {
  const [filter, setFilter] = useState("all");

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const completed = todos.filter((todo) => todo.completed).length;
  const remaining = todos.length - completed;

  return (
    <div className="home-page">

      <div className="page-heading">
        <div>
          <h1>My Tasks</h1>
          <p>Manage your daily activities</p>
        </div>

        <Link to="/add" className="add-btn">
          + Add Task
        </Link>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h2>{todos.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <h2>{remaining}</h2>
          <p>Remaining</p>
        </div>

        <div className="stat-card">
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>
      </div>

      <div className="filter-buttons">
        {["all", "active", "completed"].map((item) => (
          <button
            key={item}
            className={filter === item ? "selected" : ""}
            onClick={() => setFilter(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      <div className="todo-container">

        {loading && <p>Loading tasks...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && filteredTodos.length === 0 && (
          <div className="empty">
            <h3>No tasks found</h3>
            <p>Add a new task to get started.</p>
          </div>
        )}

        {!loading && !error && filteredTodos.map((todo) => (
          <TodoItem
            key={todo._id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}

      </div>
    </div>
  );
}

export default Home;