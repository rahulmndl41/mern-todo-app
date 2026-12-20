import { useState } from "react";

function TodoList({ todos, onChangeTask, onDeleteTask }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    dueDate: ""
  });

  const startEditing = (todo) => {
    setEditingId(todo._id);

    setEditForm({
      title: todo.title || "",
      description: todo.description || "",
      dueDate: todo.dueDate
        ? new Date(todo.dueDate).toISOString().split("T")[0]
        : ""
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({
      title: "",
      description: "",
      dueDate: ""
    });
  };

  const handleSave = (todo) => {
    if (!editForm.title.trim()) {
      alert("Task title is required.");
      return;
    }

    onChangeTask({
      ...todo,
      title: editForm.title.trim(),
      description: editForm.description.trim(),
      dueDate: editForm.dueDate,
    });

    cancelEditing();
  };

  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p className="empty-message">No tasks available. Add your first task!</p>
      ) : (
        todos.map((todo) => (
          <div className="todo-item" key={todo._id}>
            {editingId === todo._id ? (
              <div className="edit-task-form">
                <input
                  type="text"
                  placeholder="Task title"
                  value={editForm.title}
                  onChange={(e) =>
                    setEditForm({ ...editForm, title: e.target.value })
                  }
                />

                <textarea
                  placeholder="Task description"
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      description: e.target.value
                    })
                  }
                />

                <label>Due date</label>
                <input
                  type="date"
                  value={editForm.dueDate}
                  onChange={(e) =>
                    setEditForm({ ...editForm, dueDate: e.target.value })
                  }
                />

                <button
                  className="save-button"
                  onClick={() => handleSave(todo)}
                >
                  Save
                </button>

                <button
                  className="cancel-button"
                  onClick={cancelEditing}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <div className="todo-details">
                  <label className="todo-label">
                    <input
                      type="checkbox"
                      checked={Boolean(todo.isCompleted)}
                      onChange={() =>
                        onChangeTask({
                          ...todo,
                          isCompleted: !todo.isCompleted
                        })
                      }
                    />

                    <span className={todo.isCompleted ? "completed" : ""}>
                      {todo.title}
                    </span>
                  </label>

                  <p>{todo.description}</p>

                  {todo.dueDate && (
                    <small>
                      Due: {new Date(todo.dueDate).toLocaleDateString()}
                    </small>
                  )}

                  <small>
                    Status: {todo.isCompleted ? "Completed" : "Pending"}
                  </small>
                </div>

                <div className="todo-actions">
                  <button
                    className="edit-button"
                    onClick={() => startEditing(todo)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => onDeleteTask(todo._id)}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default TodoList;