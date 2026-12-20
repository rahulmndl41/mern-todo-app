import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { apiRequest } from "./services/api";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import AddTodo from "./pages/AddTodo";
import EditTodo from "./pages/EditTodo";

function Todo() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load tasks
  const loadTodos = async () => {
    setLoading(true);

    try {
      const data = await apiRequest("/todos");
      setTodos(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // Add task
  const handleAdd = async (task) => {
    try {
      const savedTodo = await apiRequest("/todos", {
        method: "POST",
        body: JSON.stringify(task)
      });

      setTodos((previous) => [savedTodo, ...previous]);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  // Update task
  const handleUpdate = async (id, updates) => {
    try {
      const existingTodo = todos.find((todo) => todo._id === id);

      const savedTodo = await apiRequest(`/todos/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          ...updates,
          isCompleted: existingTodo?.isCompleted ?? false
        })
      });

      setTodos((previous) =>
        previous.map((todo) =>
          todo._id === id ? savedTodo : todo
        )
      );

      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  // Toggle completion
  const handleToggle = async (todo) => {
    try {
      const updatedTodo = await apiRequest(`/todos/${todo._id}`, {
        method: "PUT",
        body: JSON.stringify({
          ...todo,
          isCompleted: !todo.isCompleted
        })
      });

      setTodos((previous) =>
        previous.map((item) =>
          item._id === todo._id ? updatedTodo : item
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    try {
      await apiRequest(`/todos/${id}`, {
        method: "DELETE"
      });

      setTodos((previous) =>
        previous.filter((todo) => todo._id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                todos={todos}
                loading={loading}
                error={error}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            }
          />

          <Route
            path="/add"
            element={<AddTodo onAdd={handleAdd} />}
          />

          <Route
            path="/edit/:id"
            element={
              <EditTodo
                todos={todos}
                onUpdate={handleUpdate}
              />
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default Todo;