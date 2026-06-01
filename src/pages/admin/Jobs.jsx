import React, { useEffect, useState } from "react";
import AdminSidebar from "./AdminSidebar";
import axios from "axios";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/jobs");
        setJobs(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
        setJobs([]);
      }
      setLoading(false);
    };

    fetchJobs();
  }, []);

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#e6f2ff" }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: "40px", backgroundColor: "#fff", borderRadius: "10px", margin: "20px" }}>
        <h1 style={{ color: "#003366", marginBottom: "20px" }}>Job Listings</h1>

        <div style={{
          backgroundColor: "#f9f9f9",
          padding: "20px",
          borderRadius: "10px",
          border: "2px solid #0077cc"
        }}>
          {loading ? (
            <p style={{ color: "#333" }}>Loading jobs...</p>
          ) : jobs.length === 0 ? (
            <p style={{ color: "#cc0000" }}>No jobs available.</p>
          ) : (
            <table style={{
              width: "100%",
              borderCollapse: "separate",
              borderSpacing: "0 10px",
              fontSize: "15px"
            }}>
              <thead>
                <tr style={{ backgroundColor: "#0077cc", color: "#fff" }}>
                  <th style={{ padding: "12px", borderTopLeftRadius: "8px", fontWeight: "600", fontSize: "16px" }}>Company</th>
                  <th style={{ padding: "12px", fontWeight: "600", fontSize: "16px" }}>Title</th>
                  <th style={{ padding: "12px", fontWeight: "600", fontSize: "16px" }}>Description</th>
                  <th style={{ padding: "12px", borderTopRightRadius: "8px", fontWeight: "600", fontSize: "16px" }}>Location</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}
                    style={{
                      backgroundColor: "#fff",
                      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                      borderRadius: "8px",
                      color: "#222",
                      fontWeight: "500",
                      transition: "background-color 0.3s"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#e0f0ff"}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#fff"}
                  >
                    <td style={{ padding: "12px", borderLeft: "2px solid #0077cc", borderRadius: "8px 0 0 8px" }}>{job.company}</td>
                    <td style={{ padding: "12px" }}>{job.title}</td>
                    <td style={{ padding: "12px" }}>{job.description}</td>
                    <td style={{ padding: "12px", borderRight: "2px solid #0077cc", borderRadius: "0 8px 8px 0" }}>{job.location}</td>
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