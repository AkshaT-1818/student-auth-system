import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const student = JSON.parse(localStorage.getItem("student"));
  const token = localStorage.getItem("token");

  const [course, setCourse] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [grievances, setGrievances] = useState([]);

  useEffect(() => {
    if (!token) navigate("/");
  }, [token, navigate]);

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

  const fetchGrievances = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/grievances",
      { headers: { Authorization: token } }
    );
    setGrievances(res.data);
  };

  useEffect(() => {
    fetchGrievances();
  }, []);

  const submitGrievance = async () => {
    await axios.post(
      "http://localhost:5000/api/grievances",
      { title, description },
      { headers: { Authorization: token } }
    );
    setTitle("");
    setDescription("");
    fetchGrievances();
  };

  const deleteGrievance = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/grievances/${id}`,
      { headers: { Authorization: token } }
    );
    fetchGrievances();
  };

  const searchGrievance = async (text) => {
    const res = await axios.get(
      `http://localhost:5000/api/grievances/search/${text}`,
      { headers: { Authorization: token } }
    );
    setGrievances(res.data);
  };

  return (
    <div className="container">
      <h2>Dashboard</h2>

      <p><b>Name:</b> {student?.name}</p>
      <p><b>Email:</b> {student?.email}</p>
      <p><b>Course:</b> {student?.course}</p>

      <h3>Update Course</h3>
      <input placeholder="New Course" onChange={(e) => setCourse(e.target.value)} />
      <button onClick={updateCourse}>Update</button>

      <h3>Update Password</h3>
      <input placeholder="Old Password" onChange={(e) => setOldPassword(e.target.value)} />
      <input placeholder="New Password" onChange={(e) => setNewPassword(e.target.value)} />
      <button onClick={updatePassword}>Update</button>

      <h3>Submit Grievance</h3>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <button onClick={submitGrievance}>Submit</button>

      <h3>Search Grievance</h3>
      <input placeholder="Search by title" onChange={(e) => searchGrievance(e.target.value)} />

      <h3>All Grievances</h3>
      {grievances.map((g) => (
        <div key={g._id} className="card">
          <h4>{g.title}</h4>
          <p>{g.description}</p>
          <p>Status: {g.status}</p>
          <button onClick={() => deleteGrievance(g._id)}>Delete</button>
        </div>
      ))}

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;