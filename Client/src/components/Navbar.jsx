import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        TaskFlow
      </Link>

      {user && (
        <div className="nav-right">
          <Link to="/" className="nav-link">
            Dashboard
          </Link>

          <Link to="/add" className="nav-add">
            + Add Task
          </Link>

          <span className="nav-user">
            {user.name}
          </span>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;