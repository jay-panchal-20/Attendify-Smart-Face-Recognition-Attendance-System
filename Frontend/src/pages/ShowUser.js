import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import AdminNavbar from "../components/AdminNavbar";
import axios from "axios";

const ShowUser = () => {
  const { username } = useParams();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [admins, setAdmins] = useState([]);

  useEffect(() => {
    // Fetch Users
    fetch("http://127.0.0.1:8000/api/users/")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("User fetch error:", err));

    // Fetch Admins
    fetch("http://127.0.0.1:8000/api/admins/")
      .then((res) => res.json())
      .then((data) => setAdmins(data))
      .catch((err) => console.error("Admin fetch error:", err));
  }, []);

  const handleDeleteUser = (rollno) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    axios
      .delete(`http://127.0.0.1:8000/api/delete_user/${rollno}/`)
      .then((res) => {
        alert(res.data.message);
        setUsers(users.filter((u) => u.rollno !== rollno));
      })
      .catch(() => alert("Failed to delete user."));
  };

  const handleDeleteAdmin = (adminUsername) => {
    if (!window.confirm("Are you sure you want to delete this admin?")) return;

    axios
      .delete(`http://127.0.0.1:8000/api/delete_admin/${adminUsername}/`)
      .then((res) => {
        alert(res.data.message);
        setAdmins(admins.filter((a) => a.username !== adminUsername));
      })
      .catch(() => alert("Failed to delete admin."));
  };

  return (
    <>
  <AdminNavbar username={username} />

  <div className="container mt-4">
    {/* Student Section */}
    <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
      <h2 className="fw-bold text-dark mb-2">👨‍🎓 Student List</h2>
      <button
        className="btn btn-success rounded-pill fw-bold shadow-sm mb-2"
        style={{ fontSize: "0.9rem" }}
        onClick={() => navigate(`/adminprofile/${username}/register`)}
      >
        <i className="bi bi-person-plus me-1"></i> + Add Student
      </button>
    </div>

    <div className="card shadow-sm mb-4 border-0">
      <div className="card-body bg-light">
        {users.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-hover table-bordered align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>Sr No.</th>
                  <th>Roll No.</th>
                  <th>Full Name</th>
                  <th>Username</th>
                  <th>Password</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, index) => (
                  <tr key={u.rollno}>
                    <td>{index + 1}</td>
                    <td>{u.rollno}</td>
                    <td className="fw-semibold text-capitalize">{u.name}</td>
                    <td>{u.username}</td>
                    <td>
                      <span className="badge bg-secondary px-2 py-1">{u.password}</span>
                    </td>
                    <td className="text-capitalize">{u.role}</td>
                    <td>
                      <button
                        className="btn btn-outline-danger btn-sm rounded-pill"
                        onClick={() => handleDeleteUser(u.rollno)}
                      >
                        <i className="bi bi-trash me-1"></i> Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="alert alert-warning text-center mb-0">
            No students found...
          </div>
        )}
      </div>
    </div>

    {/* Admin Section */}
    <div className="d-flex flex-wrap justify-content-between align-items-center mt-4 mb-3">
      <h2 className="fw-bold text-dark mb-2">🧑‍💼 Admin List</h2>
      <button
        className="btn btn-success rounded-pill fw-bold shadow-sm mb-2"
        style={{ fontSize: "0.9rem" }}
        onClick={() => navigate(`/adminprofile/${username}/register_admin`)}
      >
        <i className="bi bi-person-plus me-1"></i> + Add Admin
      </button>
    </div>

    <div className="card shadow-sm border-0">
      <div className="card-body bg-light">
        {admins.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-hover table-bordered align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>Sr No.</th>
                  <th>Full Name</th>
                  <th>Username</th>
                  <th>Password</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((a, index) => (
                  <tr key={a.id}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold text-capitalize">{a.name}</td>
                    <td>{a.username}</td>
                    <td>
                      <span className="badge bg-secondary px-2 py-1">{a.password}</span>
                    </td>
                    <td className="text-capitalize">{a.role}</td>
                    <td>
                      <button
                        className="btn btn-outline-danger btn-sm rounded-pill"
                        onClick={() => handleDeleteAdmin(a.username)}
                      >
                        <i className="bi bi-trash me-1"></i> Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="alert alert-warning text-center mb-0">
            No admins found...
          </div>
        )}
      </div>
    </div>
  </div>
</>


  );
};

export default ShowUser;
