import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        TodoApp
      </Link>

      <Link to="/add" className="nav-add">
        + Add New Task
      </Link>
    </nav>
  );
}

export default Navbar;