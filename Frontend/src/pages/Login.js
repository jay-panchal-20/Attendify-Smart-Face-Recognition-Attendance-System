import React, { useState } from 'react';
// import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import LoginNavbar from '../components/LoginNavbar'

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rollno, setRollno] = useState('');

  const navigate = useNavigate();

  const loginUser = async (e) => {
    e.preventDefault();
    const userData = {
      username: username,
      password: password,
      rollno : rollno
      
    };
    
    try{
      const response = await fetch('http://127.0.0.1:8000/api/login/',
        {
          method : "POST",
          headers : {"Content-Type" : "application/json"},
          body : JSON.stringify(userData)
        }
      );
      const data = await response.json();
      if (!response.ok) {
        alert('Wrong Username and Password !!!');
        return;
      }

      console.log(data.username);
      alert(`Login successful! Welcome ${username}`);
      
      if(data.role==='student'){
        navigate('/profile/'+username);
      }
      else if(data.role==='admin'){
        navigate('/adminprofile/'+username);
      }

    }catch(err){
      console.log(err);
      alert("Login failed. Check console for details.");
    }
  };

  return (
    <>
    <LoginNavbar/>
<form
  className="container mt-5 p-4 border rounded shadow-sm bg-light"
  style={{ maxWidth: "400px" }}
  onSubmit={loginUser}
>
  <h2 className="text-center mb-2" style={{ color: '#0d6efd' }}>Login</h2>
  {/* <hr className="mb-4" style={{ borderTop: '2px solid #2968ceff', width: '100%', margin: '0 auto' }} /> */}

  <div className="mb-3">
    <label htmlFor="username" className="form-label fw-bold">Username</label>
    <input
      id="username"
      type="text"
      className="form-control"
      placeholder="Enter your username"
      value={username}
      onChange={e => setUsername(e.target.value)}
      required
    />
  </div>

  <div className="mb-3">
    <label htmlFor="rollno" className="form-label fw-bold">Roll No</label>
    <input
      id="rollno"
      type="text"
      className="form-control"
      placeholder="Enter your roll nubmer (only for student)"
      value={rollno}
      onChange={e => setRollno(e.target.value)}
      
    />
  </div>

  <div className="mb-3">
    <label htmlFor="password" className="form-label fw-bold">Password</label>
    <input
      id="password"
      type="password"
      className="form-control"
      placeholder="Enter your password"
      value={password}
      onChange={e => setPassword(e.target.value)}
      required
    />
  </div>

  <button type="submit" className="btn btn-primary w-100">Login</button>
</form>

</>
  );
};

export default Login;

