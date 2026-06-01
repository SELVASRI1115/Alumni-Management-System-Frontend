import React from "react";
import AlumniSidebar from "../alumni/AlumniSidebar"; // ✅ Adjust path if needed

export default function AlumniDashboard() {
  return (
    <div style={{ display: "flex", height: "100vh", backgroundColor: "#e0f2ff" }}>
      {/* ✅ Fixed Sidebar */}
      <div
        style={{
          width: "250px",
          backgroundColor: "#ffffff",
          boxShadow: "2px 0 8px rgba(0,0,0,0.1)",
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          zIndex: 1000,
        }}
      >
        <AlumniSidebar />
      </div>

      {/* ✅ Scrollable Dashboard Content */}
      <div
        style={{
          marginLeft: "250px",
          flex: 1,
          padding: "40px",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            padding: "30px",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
            color: "#0f172a",
          }}
        >
          {/* Image Section */}
          <img
            src="/alumni.jpg"
            alt="Karpagam College"
            style={{
              width: "100%",
              maxHeight: "400px",
              objectFit: "cover",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
              marginBottom: "30px",
            }}
          />

          {/* Welcome Section */}
          <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>Welcome, Alumni 🎓</h1>
          <p style={{ fontSize: "18px", marginBottom: "30px" }}>
            Stay connected, celebrate your journey, and make a lasting impact on the next generation.
          </p>

          {/* Highlights Section */}
          <h2 style={{ fontSize: "28px", marginBottom: "10px" }}>🌟 Community Highlights</h2>
          <ul style={{ fontSize: "18px", lineHeight: "1.8" }}>
            <li>📅 <strong>Recent Events:</strong> Alumni Meet 2025, Career Talks, Hackathon Mentorship</li>
            <li>💖 <strong>Donation Impact:</strong> 3 scholarships funded, lab upgrades, student travel support</li>
            <li>🤝 <strong>Mentorship:</strong> 45 students matched with alumni mentors this semester</li>
          </ul>
        </div>
      </div>
    </div>
  );
}