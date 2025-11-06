import React, { useState } from 'react';
import AdminNavbar from '../components/AdminNavbar';
import { useParams } from "react-router-dom";

const Register = () => {
  const { username } = useParams();
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [form, setForm] = useState({
    name: '',
    rollno: '',
    birthDate: '',
    password: '',
    role: 'student',
    face_image: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const validateForm = () => {
    const { name, rollno, birthDate, password, face_image } = form;

    // Name must be at least 2 words
    if (!name.trim() || name.split(" ").length < 2) {
      setMessage("Please enter full name (first and last).");
      setMessageType("error");
      return false;
    }

    // Roll No: only numbers allowed
    if (!/^\d+$/.test(rollno)) {
      setMessage("Roll number must be numeric.");
      setMessageType("error");
      return false;
    }

    // Birth date format check (dd/mm/yyyy)
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(birthDate)) {
      setMessage("Birth date must be in dd/mm/yyyy format.");
      setMessageType("error");
      return false;
    }

    // Password length check
    if (password.length !==4 || !/^\d{4}$/.test(form.password)) {
      setMessage("Password must be exactly 4 digits (numeric only).");
      setMessageType("error");
      return false;
    }

    // Image required
    if (!face_image) {
      setMessage("Please upload a profile image.");
      setMessageType("error");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return; // stop if validation fails

    const userData = {
      name: form.name,
      password: form.password,
      birthDate: form.birthDate,
      role: form.role,
      rollno: form.rollno
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/api/register/', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData)
      });

      const data = await response.json();
      console.log(data);

      if (!response.ok) {
        // Show backend error message
        const errorMsg = data.rollno?.[0] || data.username?.[0] || data.detail || "Registration failed.";
        setMessage(errorMsg);
        setMessageType("error");
        return; // stop here, don't upload image
      }


      const formData = new FormData();
      const firstName = form.name.split(" ")[0].toLowerCase();
      const [day, month] = form.birthDate.split("/"); // dd/mm/yyyy
      const usernameGenerated = `${firstName}@${day}${month}`;
      formData.append("username", usernameGenerated);
      formData.append("image", form.face_image);

      const imgRes = await fetch('http://127.0.0.1:8000/api/uploadimage/', {
        method: 'POST',
        body: formData
      });

      const imgData = await imgRes.json();

      setMessage("User registered and image uploaded successfully!");
      setMessageType("success");
      console.log(data, imgData);

      setForm({
        name: '',
        rollno: '',
        birthDate: '',
        password: '',
        role: 'student',
        face_image: null
      });

    } catch (err) {
      console.log(err);
      setMessage("Registration failed. Please try again.");
      setMessageType("error");
    }
  };

  return (
    <>
      <AdminNavbar username={username} />

      {message && (
        <div className="d-flex justify-content-center mt-4">
          <div
            className={`alert ${messageType === "success" ? "alert-success" : "alert-danger"} text-center shadow-sm rounded-pill px-4 py-2`}
              role="alert"
              style={{
                width:'auto',
                fontWeight: "500",
                letterSpacing: "0.5px"
              }}>
            {message}
          </div>
        </div>
      )}

      <div className="container mt-3">
        <form
          className="container mt-3 p-4 border rounded shadow-sm bg-light"
          style={{ maxWidth: "500px" }}
          onSubmit={handleSubmit}
        >
          <h2 className="text-center mb-3" style={{ color: '#0d6efd' }}>Register</h2>

          {/* Full Name */}
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-bold">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-control"
              value={form.name}
              placeholder="Eg : name surname"
              onChange={handleChange}
              required
            />
          </div>

          {/* Roll No */}
          <div className="mb-3">
            <label htmlFor="rollno" className="form-label fw-bold">Roll No</label>
            <input
              type="text"
              id="rollno"
              name="rollno"
              className="form-control"
              value={form.rollno}
              placeholder="Enter roll number"
              onChange={handleChange}
              required
            />
          </div>

          {/* Birth Date */}
          <div className="mb-3">
            <label htmlFor="birthDate" className="form-label fw-bold">Birth Date</label>
            <input
              type="text"
              id="birthDate"
              name="birthDate"
              className="form-control"
              value={form.birthDate}
              placeholder="Eg : dd/mm/yyyy"
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-bold">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-control"
              value={form.password}
              placeholder="Create a password"
              onChange={handleChange}
              required
            />
          </div>

          {/* Role */}
          

          {/* Profile Image */}
          <div className="mb-3">
            <label htmlFor="face_image" className="form-label fw-bold">Profile Image</label>
            <input
              type="file"
              id="face_image"
              name="face_image"
              className="form-control"
              accept="image/*"
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">Register</button>
        </form>
      </div>
    </>
  );
};

export default Register;
