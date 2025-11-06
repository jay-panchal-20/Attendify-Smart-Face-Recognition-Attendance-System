import { useEffect,useState } from 'react';
import {useParams} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
// import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import axios from 'axios';
import '../css/profile.css'

function Profile(){
    // const navigate = useNavigate();
    const params = useParams();
    const username = params.username;
    const [data,setData] = useState({});
    const [imageUrl, setImageUrl] = useState("");

    const userData = {'username':username}

    const get_userdata=async()=>{
        // fetch profile detail 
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
  <Navbar username={data.username} />
  <div className="container mt-5 d-flex justify-content-center">
    <div className="card profile-card shadow-lg border-0 rounded-4 p-4">
      <div className="row g-4 align-items-center">
        {/* Profile Image Left */}
        <div className="col-md-4 text-center">
          <img
            src={imageUrl || "/images/default.jpg"}
            alt="Profile"
            className="profile-img rounded-circle shadow"
          />
        </div>

        {/* Profile Info Right */}
        <div className="col-md-8">
          <h2 className="profile-title mb-4 fw-bold">User Profile</h2>

          {/* Username */}
          <div className="profile-field mb-3 d-flex">
            <div className="profile-label">Username:</div>
            <div className="profile-value">{data.username}</div>
          </div>

          {/* Full Name */}
          <div className="profile-field mb-3 d-flex">
            <div className="profile-label">Full Name:</div>
            <div className="profile-value">
              {data.name &&
                data.name
                  .toLowerCase()
                  .replace(/\b\w/g, char => char.toUpperCase())}
            </div>
          </div>

          {/* Roll No */}
          <div className="profile-field mb-3 d-flex">
            <div className="profile-label">Roll No:</div>
            <div className="profile-value">{data.rollno}</div>
          </div>

          {/* Role */}
          <div className="profile-field mb-3 d-flex">
            <div className="profile-label">Role:</div>
            <div className="profile-value text-capitalize">{data.role}</div>
          </div>

          <hr />
          <a
            className="btn btn-outline-danger btn-sm px-4"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (window.confirm("Are you sure you want to log out?")) {
                window.location.href = "/login"; // redirect after confirmation
              }
            }}
          >
            Log Out
          </a>
        </div>
      </div>
    </div>
  </div>
</>

    )
}
export default Profile;