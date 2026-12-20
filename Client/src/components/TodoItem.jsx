import { Link } from "react-router-dom";

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">
      <div className="todo-info">
        <input
          type="checkbox"
          checked={Boolean(todo.isCompleted)}
          onChange={() => onToggle(todo)}
        />

        <div>
          <h3 className={todo.isCompleted ? "completed" : ""}>
            {todo.title}
          </h3>

          <p>{todo.description}</p>

          {todo.dueDate && (
            <small>
              Due: {new Date(todo.dueDate).toLocaleDateString()}
            </small>
          )}

          <p>
            Status: {todo.isCompleted ? "Completed" : "Pending"}
          </p>
        </div>
      </div>

      <div className="todo-actions">
        <Link to={`/edit/${todo._id}`} className="edit-btn">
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