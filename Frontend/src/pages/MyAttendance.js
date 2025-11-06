import { useParams } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from '../components/Navbar';
import AttendancePieChart from "../components/AttendancePieChart";

const MyAttendance = () => {
  const { username } = useParams();

  const [summary, setSummary] = useState({ present: 0, absent: 0 });


  const [filters, setFilters] = useState({
    date: "",
    status: "",
  });

  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    fetchAttendance();
    // eslint-disable-next-line
  }, []);

  const fetchAttendance = async () => {
  try {
    const res = await axios.post(
      "http://127.0.0.1:8000/attendance/get_attendance_history/",
      {
        username: username,
        date: filters.date,
        status: filters.status,
      }
    );

    setAttendance(res.data.attendance);

    // Calculate present/absent counts for chart
    
    setSummary(res.data.summary);

  } catch (err) {
    console.error(err);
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

  return (
    <>
  <Navbar username={username} />
  <div className="container mt-4">
    {/* Page Heading */}
    <div className="text-center mb-4">
      <h2 className="fw-bold text-dark">📊 My Attendance History</h2>
      <p className="text-muted">Track your daily attendance and performance</p>
    </div>

    {/* Summary Cards */}
    <div className="row text-center mb-4">
      <div className="col-md-4 mb-2">
        <div className="card shadow-sm border-0">
          <div className="card-body bg-light">
            <h5 className="card-title">Total</h5>
            <p className="display-6 fw-bold mb-0">
              {summary.present+summary.absent}
            </p>
          </div>
        </div>
      </div>
      <div className="col-md-4 mb-2">
        <div className="card shadow-sm border-0">
          <div className="card-body bg-light">
            <h5 className="card-title text-success">Present</h5>
            <p className="display-6 fw-bold text-success mb-0">
              {summary.present}
            </p>
          </div>
        </div>
      </div>
      <div className="col-md-4 mb-2">
        <div className="card shadow-sm border-0">
          <div className="card-body bg-light">
            <h5 className="card-title text-danger">Absent</h5>
            <p className="display-6 fw-bold text-danger mb-0">
              {summary.absent}
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* Pie Chart */}
    <div className="card shadow-sm mb-4 border-0">
      <div className="card-body bg-light">
        <h5 className="text-center text-dark mb-3">
          Attendance Distribution
        </h5>
        <AttendancePieChart
          presentPercentage={summary.present_percentage}
          absentPercentage={summary.absent_percentage}
        />
      </div>
    </div>

    {/* Filters */}
    <div className="card shadow-sm mb-4 border-0">
      <div className="card-body bg-light">
        <h5 className="mb-3 text-dark">🔍 Filter Records</h5>
        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-4">
            <input
              type="date"
              name="date"
              className="form-control"
              value={filters.date}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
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
          <div className="col-md-4">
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
                <th style={{ width: "120px" }}>Date</th>
                <th style={{ width: "100px" }}>Time</th>
                <th style={{ width: "120px" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.length > 0 ? (
                attendance.map((record, index) => (
                  <tr
                    key={index}
                    className={
                      record.status.toLowerCase() === "present"
                        ? "table-success"
                        : "table-danger"
                    }
                  >
                    <td>{index + 1}</td>
                    <td>{record.date}</td>
                    <td>{record.time}</td>
                    <td
                      style={{
                        fontWeight: "bold",
                        color:
                          record.status.toLowerCase() === "present"
                            ? "green"
                            : "red",
                      }}
                    >
                      {record.status}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center text-muted">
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

export default MyAttendance;
