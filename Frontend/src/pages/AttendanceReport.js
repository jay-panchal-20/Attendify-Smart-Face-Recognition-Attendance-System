import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminNavbar from "../components/AdminNavbar";
import { useParams } from "react-router-dom";

const AttendanceReport = () => {
  const {username} = useParams();
  const [filters, setFilters] = useState({
    rollno: "",
    username: "",
    date: "",
    status: "",
  });
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/attendance/attendance_report/",
        filters
      );
      setAttendance(res.data.attendance);
    } catch (error) {
      console.error("Error fetching attendance:", error);
    }
  };

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchAttendance();
  };
  console.log(attendance)


  return (
    <>
  <AdminNavbar username={username} />

  <div className="container mt-4">
    {/* Page Heading */}
    <div className="text-center mb-4">
      <h2 className="fw-bold text-dark">📊 Attendance Report</h2>
      <p className="text-muted">Filter and review attendance records</p>
    </div>

    <div className="row text-center mb-4">
  <div className="col-md-3 mb-2">
    <div className="card shadow-sm border-0">
      <div className="card-body bg-light">
        <h6 className="text-dark">Total</h6>
        <p className="display-6 fw-bold mb-0">{attendance.length}</p>
      </div>
    </div>
  </div>
  <div className="col-md-3 mb-2">
    <div className="card shadow-sm border-0">
      <div className="card-body bg-light">
        <h6 className="text-success">Present</h6>
        <p className="display-6 fw-bold text-success mb-0">{attendance.filter(a => a.status.toLowerCase() === 'present').length}</p>
      </div>
    </div>
  </div>
  <div className="col-md-3 mb-2">
    <div className="card shadow-sm border-0">
      <div className="card-body bg-light">
        <h6 className="text-danger">Absent</h6>
        <p className="display-6 fw-bold text-danger mb-0">{attendance.filter(a => a.status.toLowerCase() === 'absent').length}</p>
      </div>
    </div>
  </div>
  <div className="col-md-3 mb-2">
    <div className="card shadow-sm border-0">
      <div className="card-body bg-light">
        <h6 className="text-dark">Attendance %</h6>
        <p className="display-6 fw-bold mb-0">
          {attendance.length > 0 ? Math.round((attendance.filter(a => a.status.toLowerCase() === 'present').length / attendance.length) * 100) + "%" : "-"}
        </p>
      </div>
    </div>
  </div>
</div>


    {/* Filters */}
    <div className="card shadow-sm mb-4 border-0">
      <div className="card-body bg-light">
        <h5 className="mb-3 text-dark">🔍 Filter Records</h5>
        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-2">
            <input
              type="text"
              name="rollno"
              placeholder="Roll No"
              className="form-control"
              value={filters.rollno}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="form-control"
              value={filters.username}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <input
              type="date"
              name="date"
              className="form-control"
              value={filters.date}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-2">
            <select
              name="status"
              className="form-select"
              value={filters.status}
              onChange={handleChange}
            >
              <option value="">All Status</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
            </select>
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-dark w-100">
              Apply Filter
            </button>
          </div>
        </form>
      </div>
    </div>

    {/* Attendance Table */}
    <div className="card shadow-sm border-0">
      <div className="card-body bg-light">
        <h5 className="mb-3 text-dark">📅 Attendance Records</h5>
        <div className="table-responsive">
          <table className="table table-bordered table-hover table-sm text-center align-middle">
            <thead className="table-dark">
              <tr>
                <th style={{ width: "60px" }}>Sr. No</th>
                <th style={{ width: "100px" }}>Roll No</th>
                <th style={{ width: "160px" }}>Username</th>
                <th style={{ width: "120px" }}>Date</th>
                <th style={{ width: "100px" }}>Time</th>
                <th style={{ width: "120px" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.length > 0 ? (
                attendance.map((row, index) => (
                  <tr
                    key={index}
                    className={
                      row.status.toLowerCase() === "present"
                        ? "table-success"
                        : "table-danger"
                    }
                  >
                    <td>{index + 1}</td>
                    <td>{row.rollno}</td>
                    <td className="fw-semibold">{row.username}</td>
                    <td>{row.date}</td>
                    <td>{row.time}</td>
                    <td
                      style={{
                        fontWeight: "bold",
                        color:
                          row.status.toLowerCase() === "present"
                            ? "green"
                            : "red",
                      }}
                    >
                      {row.status}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center text-muted">
                    🚫 No attendance records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</>


  );
};

export default AttendanceReport;
