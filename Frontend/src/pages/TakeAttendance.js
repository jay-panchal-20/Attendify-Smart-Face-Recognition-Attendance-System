import AdminNavbar from "../components/AdminNavbar";
import { useParams } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";



const TakeAttendance=()=>{
       const handleTakeAttendance = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/attendance/take_attendance/",
        {},  
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Attendance response:", response.data);
      // alert("Attendance taken: " + response.data.usernames.join(", "));
      alert("Attendance Taken")
    } catch (error) {
      console.error("Error taking attendance:", error);
      alert("Failed to take attendance");
    }
  }; 

    const {username} = useParams();
    return(
       <>
  <AdminNavbar username={username} />

  <div className="container d-flex justify-content-center align-items-center mt-5">
    <div className="card shadow-sm rounded-4 p-5 text-center" style={{ maxWidth: "400px", width: "100%" }}>
      <h2 className="mb-4 fw-bold text-dark">📋 Take Today's Attendance</h2>
      <p className="text-muted mb-4">Click the button below to mark attendance for all students today.</p>
      <button
        className="btn btn-success btn-lg px-5 fw-semibold shadow"
        onClick={handleTakeAttendance}
      >
        Take Attendance
      </button>
    </div>
  </div>
</>

    )
}
export default TakeAttendance;