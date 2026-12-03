import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function AddTodo({ onAdd }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task");
      return;
    }

    const success = await onAdd(title.trim());

    if (success) {
      navigate("/");
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">

        <Link to="/" className="back-link">
          ← Back to Home
        </Link>

        <h1>Add New Task</h1>
        <p>Create a new task for your day.</p>

        <form onSubmit={handleSubmit}>
          <label>Task Name</label>

          <input
            type="text"
            placeholder="Enter your task..."
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError("");
            }}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">
            Save Task
          </button>
        </form>

      </div>
    </div>
  );
}

export default AddTodo;