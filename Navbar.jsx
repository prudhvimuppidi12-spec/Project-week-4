import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom px-4 shadow">
      
      <Link className="navbar-brand fw-bold" to="/home">
        🏏 IPL Fan Zone
      </Link>

      <div className="navbar-nav ms-auto d-flex align-items-center">

        <Link className="nav-link" to="/matches">
          Matches
        </Link>

        <Link className="nav-link text-warning fw-bold" to="/cart">
          🛒 Cart
        </Link>

        <Link className="btn btn-outline-light ms-3" to="/">
          Logout
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;