import { useState } from "react";
import { Link } from "react-router-dom";
import TodoItem from "../components/TodoItem";

function Home({ todos, loading, error, onToggle, onDelete }) {
  const [filter, setFilter] = useState("all");

  const completed = todos.filter(
    (todo) => todo.isCompleted
  ).length;

  const remaining = todos.length - completed;

  const overdue = todos.filter((todo) => {
    if (!todo.dueDate || todo.isCompleted) return false;

    const dueDate = new Date(todo.dueDate);
    dueDate.setHours(23, 59, 59, 999);

    return dueDate < new Date();
  }).length;

  const progress =
    todos.length > 0
      ? Math.round((completed / todos.length) * 100)
      : 0;

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.isCompleted;
    if (filter === "completed") return todo.isCompleted;
    return true;
  });

  return (
    <div className="home-page">

      {/* Page heading */}
      <div className="page-heading">
        <div>
          <h1>My Tasks</h1>
          <p>Keep track of your work and stay organized.</p>
        </div>

        <Link to="/add" className="add-btn">
          + Add Task
        </Link>
      </div>

      {/* Statistics */}
      <div className="stats">

        <div className="stat-card">
          <h2>{todos.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <h2>{remaining}</h2>
          <p>Pending Tasks</p>
        </div>

        <div className="stat-card">
          <h2>{completed}</h2>
          <p>Completed Tasks</p>
        </div>

        <div className="stat-card">
          <h2>{overdue}</h2>
          <p>Overdue Tasks</p>
        </div>

      </div>

      {/* Progress */}
      <div className="progress-card">
        <div className="progress-heading">
          <div>
            <h3>Task Progress</h3>
            <p>Your overall completion rate</p>
          </div>

          <strong>{progress}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Task section */}
      <div className="task-section-heading">
        <h2>Your Tasks</h2>
        <span>{filteredTodos.length} tasks</span>
      </div>

      {/* Filters */}
      <div className="filter-buttons">
        {[
          { value: "all", label: "All Tasks" },
          { value: "active", label: "Pending" },
          { value: "completed", label: "Completed" }
        ].map((item) => (
          <button
            key={item.value}
            className={filter === item.value ? "selected" : ""}
            onClick={() => setFilter(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="todo-container">

        {loading && (
          <div className="loading-state">
            <div className="skeleton" />
            <div className="skeleton" />
            <div className="skeleton" />
          </div>
        )}

        {error && (
          <p className="error">{error}</p>
        )}

        {!loading && !error && filteredTodos.length === 0 && (
          <div className="empty">
            <h3>
              {filter === "completed"
                ? "No completed tasks"
                : filter === "active"
                ? "No pending tasks"
                : "No tasks yet"}
            </h3>

            <p>
              {filter === "all"
                ? "Create your first task to get started."
                : "Your tasks will appear here."}
            </p>

            {filter === "all" && (
              <Link to="/add" className="add-btn empty-add-btn">
                Create a Task
              </Link>
            )}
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