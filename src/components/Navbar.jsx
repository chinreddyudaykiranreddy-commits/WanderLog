import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2>WanderLog</h2>

      <div className="nav-links">
        <Link to="/explore">Explore</Link>

        <Link to="/bucket-list">
          Bucket List
        </Link>

        <Link to="/visited">
          Visited
        </Link>

        <button className="button secondary" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;