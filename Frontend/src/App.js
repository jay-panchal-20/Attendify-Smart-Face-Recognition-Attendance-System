import { BrowserRouter as Router, Routes, Route,Link } from 'react-router-dom';
import Login from './pages/Login';      // Adjust path as needed
import Register from './pages/Register';    // Optional
// import Home from './pages/Logout';        // Optional
import ShowUser from './pages/ShowUser';
import Profile from './pages/Profile';
import AdminProfile from './pages/AdminProfile'
import TakeAttendance from './pages/TakeAttendance';
import AttendanceReport from './pages/AttendanceReport';
import { useState } from 'react';
import MyAttendance from './pages/MyAttendance';
import RegisterAdmin from './pages/RegisterAdmin';
import './App.css';

function App() {
  return (
    <>
    {/* <UserContext.Provider value={{ username, setUsername }}> */}

    <Router>
      {/* <Link to ="/show_user">Show Users</Link>
      <Link to='/register'>Add User</Link>
      <Link to='/login'>Login</Link> */}
    
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route path='/adminprofile/:username/register' element={<Register/>}/>

        
        <Route path="/profile/:username" element={<Profile />} />
        <Route path = '/profile/:username/my_attendance' element = {<MyAttendance/>}/>

        <Route path ='/adminprofile/:username' element = {<AdminProfile/>}/>
        <Route path='/adminprofile/:username/show_users' element={<ShowUser/>}/>
        <Route path ='/adminprofile/:username/take_attendance' element = {<TakeAttendance/>}/>
        <Route path ='/adminprofile/:username/attendance_report' element={<AttendanceReport/>}/>
        <Route path='/adminprofile/:username/register_admin' element = {<RegisterAdmin/>}/>

      </Routes>
    </Router>
    {/* </UserContext.Provider> */}

    </>
  );
}

export default App;
