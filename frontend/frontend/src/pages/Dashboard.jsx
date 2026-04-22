import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const student = JSON.parse(localStorage.getItem("student"));
  const token = localStorage.getItem("token");

  const [course, setCourse] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const updateCourse = async () => {
    try {
      await axios.put(
        "http://localhost:5000/api/update-course",
        { course },
        { headers: { Authorization: token } }
      );
      alert("Course Updated");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const updatePassword = async () => {
    try {
      await axios.put(
        "http://localhost:5000/api/update-password",
        { oldPassword, newPassword },
        { headers: { Authorization: token } }
      );
      alert("Password Updated");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <p>Name: {student?.name}</p>
      <p>Email: {student?.email}</p>
      <p>Course: {student?.course}</p>

      <h3>Update Course</h3>
      <input placeholder="New Course" onChange={(e) => setCourse(e.target.value)} />
      <button onClick={updateCourse}>Update</button>

      <h3>Update Password</h3>
      <input placeholder="Old Password" onChange={(e) => setOldPassword(e.target.value)} />
      <input placeholder="New Password" onChange={(e) => setNewPassword(e.target.value)} />
      <button onClick={updatePassword}>Update</button>

      <br /><br />
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;