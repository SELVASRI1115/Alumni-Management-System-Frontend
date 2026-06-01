import React from "react";
import { Link } from "react-router-dom";

export default function AlumniSidebar() {
  return (
    <div style={{
      width: "250px",
      background: "#1e293b",
      color: "#fff",
      minHeight: "100vh",
      padding: "30px 0"
    }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>ALUMNI</h2>
      <nav>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ margin: "18px 0" }}>
            <Link to="/alumni/dashboard" style={linkStyle}>Dashboard</Link>
          </li>
          <li style={{ margin: "18px 0" }}>
            <Link to="/alumni/profile" style={linkStyle}>Profile</Link>
          </li>
          <li style={{ margin: "18px 0" }}>
            <Link to="/alumni/events" style={linkStyle}>Events</Link>
          </li>
          <li style={{ margin: "18px 0" }}>
            <Link to="/alumni/donations" style={linkStyle}>Donate</Link>
          </li>
           <li style={{ margin: "18px 0" }}>
            <Link to="/alumni/jobs" style={linkStyle}>Manage Job</Link>
          </li>
          <li style={{ margin: "18px 0" }}>
            <Link to="/alumni/mentorship" style={linkStyle}>Manage Mentee</Link>
          </li>
          <li style={{ margin: "18px 0" }}>
            <Link to="/login" style={linkStyle}>Logout</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontSize: "16px",
  padding: "8px 20px",
  display: "block",
  borderRadius: "6px",
  transition: "background 0.2s",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};