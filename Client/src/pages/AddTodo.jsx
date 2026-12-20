import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function AddTodo({ onAdd }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const success = await onAdd({
        ...formData,
        title: formData.title.trim()
      });

      if (success) {
        navigate("/");
      } else {
        setError("Unable to save task. Please try again.");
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

        <h1>Add New Task</h1>
        <p>Create a task and organize your work.</p>

        <form onSubmit={handleSubmit}>
          <label>Task Title</label>
          <input
            type="text"
            placeholder="Enter task title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            required
          />

          <label>Description</label>
          <textarea
            placeholder="Describe your task..."
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            rows="4"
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
            {loading ? "Saving..." : "Save Task"}
          </button>
        </form>

      </div>
    </div>
  );
}

export default AddTodo;