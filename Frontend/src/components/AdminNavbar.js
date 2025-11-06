import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../css/Navbar.css"; // keep your custom styles

const AdminNavbar = ({ username }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      navigate("/login");
    }
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm custom-navbar">
      <Container>
        {/* Brand */}
        <Navbar.Brand href={`/adminprofile/${username}`} style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
          <span className="brand-highlight">Attend</span>ify
        </Navbar.Brand>

        {/* Toggle for Mobile */}
        <Navbar.Toggle aria-controls="admin-navbar-nav" />

        <Navbar.Collapse id="admin-navbar-nav">
          <Nav className="ms-auto gap-2">
            <Nav.Link href={`/adminprofile/${username}`}>Profile</Nav.Link>
            <Nav.Link href={`/adminprofile/${username}/attendance_report`}>Attendance Report</Nav.Link>
            <Nav.Link href={`/adminprofile/${username}/show_users`}>Show All Users</Nav.Link>
            <Nav.Link href={`/adminprofile/${username}/take_attendance`}>Take Attendance</Nav.Link>
            <Button variant="danger" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AdminNavbar;
