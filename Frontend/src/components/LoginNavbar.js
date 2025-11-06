import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/Navbar.css"; // we'll add styles here

const Navbar = ({ username }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar shadow-sm">
      <div className="container">
        {/* Brand / Title */}
        <Link className="navbar-brand fw-bold fs-4" to={``}>
          <span className="brand-highlight">Attend</span>ify
        </Link>

        {/* Toggle for Mobile */}
        
      </div>
    </nav>
  );
};

export default Navbar;
