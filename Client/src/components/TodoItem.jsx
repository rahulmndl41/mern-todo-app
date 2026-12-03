import { Link } from "react-router-dom";

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">

      <div className="todo-info">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
        />

        <span className={todo.completed ? "completed" : ""}>
          {todo.title}
        </span>
      </div>

      <div className="todo-actions">
        <Link
          to={`/edit/${todo._id}`}
          className="edit-btn"
        >
          Edit
        </Link>

        <button
          className="delete-btn"
          onClick={() => onDelete(todo._id)}
        >
          Delete
        </button>
      </div>

    </div>
  );
}

export default TodoItem;