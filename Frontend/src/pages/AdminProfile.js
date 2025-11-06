import { useEffect,useState } from 'react';
import {useParams} from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import AdminNavbar from '../components/AdminNavbar';

function AdminProfile(){
    const params = useParams();
    const username = params.username;
    const [data,setData] = useState('');
    const [imageUrl, setImageUrl] = useState("");

    const userData = {'username':username}

    const get_userdata=async()=>{
        try{    
            const response = await fetch('http://127.0.0.1:8000/api/getuser/',
                {
                method : "POST",
                headers : {"Content-Type" : "application/json"},
                body : JSON.stringify(userData)
                }
            );
            const data = await response.json();
            setData(data);
            console.log(data.username);
        }catch(err){
            console.log(err);
            alert("somthing went wrong in profile.js");
        }
    }

    const fetchImage = async () => {
      try {
        const res = await axios.post("http://127.0.0.1:8000/api/fetch_image/", {
          username: username,
        });
        setImageUrl(res.data.image_url);
      } catch (err) {
        console.error(err);
        alert("Something went wrong in fetchImage");
      }
    };

    useEffect(() => {
        get_userdata();
        fetchImage();
    }, [username]);

    return(
        <>
        <AdminNavbar username = {username}/>
  <div className="container mt-5 d-flex justify-content-center">
    <div
      className="card shadow-lg border-0 rounded-4 p-4"
      style={{ maxWidth: "900px", width: "100%", backgroundColor: "#fdfdfd" }}
    >
      <div className="row g-4 align-items-center">
        {/* Profile Image Left */}
        <div className="col-md-4 text-center">
          <img
            src={imageUrl || "/images/default.jpg"}
            alt="Profile"
            className="rounded-circle shadow"
            style={{
              width: "180px",
              height: "180px",
              objectFit: "cover",
              border: "5px solid #ffffff",
              backgroundColor: "#f0f0f0"
            }}
          />
        </div>

        {/* Profile Info Right */}
        <div className="col-md-8">
          <h2 className="text-primary mb-4 fw-bold">Admin Profile</h2>

          {/* Username */}
          <div className="mb-3 d-flex">
            <div
              className="fw-semibold text-dark me-3"
              style={{ width: "140px", fontSize: "1.1rem" }}
            >
              Username:
            </div>
            <div className="text-muted" style={{ fontSize: "1.1rem" }}>
              {data.username}
            </div>
          </div>

          {/* Full Name */}
          <div className="mb-3 d-flex">
            <div
              className="fw-semibold text-dark me-3"
              style={{ width: "140px", fontSize: "1.1rem" }}
            >
              Full Name:
            </div>
            <div className="text-muted" style={{ fontSize: "1.1rem" }}>
              {data.name &&
                data.name
                  .toLowerCase()
                  .replace(/\b\w/g, char => char.toUpperCase())}
            </div>
          </div>

          {/* Roll No */}
          

          {/* Role */}
          <div className="mb-3 d-flex">
            <div
              className="fw-semibold text-dark me-3"
              style={{ width: "140px", fontSize: "1.1rem" }}
            >
              Role:
            </div>
            <div
              className="text-capitalize text-muted"
              style={{ fontSize: "1.1rem" }}
            >
              {data.role}
            </div>
          </div>

          <hr />
          <a className="btn btn-outline-danger btn-sm" href='/login'>
            Log Out
          </a>
          
        </div>
      </div>
    </div>
  </div>
</>

    )
}
export default AdminProfile;