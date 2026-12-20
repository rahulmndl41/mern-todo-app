import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

function EditTodo({ todos, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const todo = todos.find((item) => item._id === id);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (todo) {
      setFormData({
        title: todo.title || "",
        description: todo.description || "",
        dueDate: todo.dueDate
          ? new Date(todo.dueDate).toISOString().split("T")[0]
          : ""
      });
    }
  }, [todo]);

  if (!todo) {
    return (
      <div className="form-page">
        <div className="form-card">
          <h2>Task not found</h2>
          <Link to="/">Back to Home</Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError("Task title cannot be empty.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const success = await onUpdate(id, {
        ...formData,
        title: formData.title.trim()
      });

      if (success) {
        navigate("/");
      } else {
        setError("Unable to update task.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>

        <h1>Edit Task</h1>
        <p>Update your task details.</p>

        <form onSubmit={handleSubmit}>
          <label>Task Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            required
          />

          <label>Description</label>
          <textarea
            rows="4"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />

          <label>Due Date</label>
          <input
            type="date"
            value={formData.dueDate}
            onChange={(e) =>
              setFormData({ ...formData, dueDate: e.target.value })
            }
          />

          {error && <p className="error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update Task"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditTodo;