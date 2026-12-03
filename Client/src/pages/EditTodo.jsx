import { useState, useEffect } from "react";
import {
  useNavigate,
  useParams,
  Link
} from "react-router-dom";

function EditTodo({ todos, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const todo = todos.find((item) => item._id === id);

  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
    }
  }, [todo]);

  if (!todo) {
    return (
      <div className="form-page">
        <div className="form-card">
          <h2>Todo not found</h2>
          <Link to="/">Back to Home</Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Task name cannot be empty");
      return;
    }

    const success = await onUpdate(id, title.trim());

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

        <h1>Edit Task</h1>
        <p>Update your existing task.</p>

        <form onSubmit={handleSubmit}>
          <label>Task Name</label>

          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError("");
            }}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">
            Update Task
          </button>
        </form>

      </div>
    </div>
  );
}

export default EditTodo;