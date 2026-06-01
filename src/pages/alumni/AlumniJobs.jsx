import React, { useEffect, useState } from "react";
import AlumniSidebar from "../alumni/AlumniSidebar";
import axios from "axios";

export default function AlumniJobs() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ title: "", company: "", location: "" });
  const [error, setError] = useState(null);

  const alumniId = 2; // Replace with actual logged-in alumni ID

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/jobs/alumni/${alumniId}`);
      setJobs(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching jobs:", err);
      setError("Failed to load jobs.");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const postJob = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await axios.post(`http://localhost:8080/api/jobs/${alumniId}`, form);
      setForm({ title: "", company: "", location: "" });
      fetchJobs();
    } catch (err) {
      console.error("Error posting job:", err);
      setError("Failed to post job. Make sure alumni ID exists in the database.");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const inputStyle = {
    padding: "10px",
    margin: "6px 0",
    width: "100%",
    borderRadius: "4px",
    border: "2px solid #0077cc",
    fontSize: "14px"
  };

  const buttonStyle = {
    backgroundColor: "#0077cc",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "10px"
  };

  const thStyle = {
    backgroundColor: "#0077cc",
    color: "#ffffff",
    padding: "10px",
    fontSize: "16px",
    border: "2px solid #0077cc"
  };

  const tdStyle = {
    padding: "10px",
    fontSize: "15px",
    border: "2px solid #0077cc",
    color: "#333333"
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f0f8ff" }}>
      <AlumniSidebar />
      <div style={{ flex: 1, padding: "20px" }}>
        <h1 style={{ color: "#003366" }}>Post & View Jobs</h1>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <div style={{ backgroundColor: "#ffffff", padding: "20px", borderRadius: "8px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#0055aa" }}>Post New Job</h3>
          <form onSubmit={postJob}>
            <input
              type="text"
              name="title"
              placeholder="Job Title"
              value={form.title}
              onChange={handleChange}
              required
              style={inputStyle}
            />
            <input
              type="text"
              name="company"
              placeholder="Company"
              value={form.company}
              onChange={handleChange}
              required
              style={inputStyle}
            />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={form.location}
              onChange={handleChange}
              required
              style={inputStyle}
            />
            <button type="submit" style={buttonStyle}>Post Job</button>
          </form>
        </div>

        <div style={{ marginTop: "30px", backgroundColor: "#ffffff", padding: "20px", borderRadius: "8px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#0055aa" }}>Your Posted Jobs</h3>
          {jobs.length === 0 ? (
            <p>No jobs posted yet.</p>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px", border: "2px solid #0077cc" }}>
              <thead>
                <tr>
                  <th style={thStyle}>Title</th>
                  <th style={thStyle}>Company</th>
                  <th style={thStyle}>Location</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td style={tdStyle}>{job.title}</td>
                    <td style={tdStyle}>{job.company}</td>
                    <td style={tdStyle}>{job.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}