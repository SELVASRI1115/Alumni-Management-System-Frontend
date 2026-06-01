import React from "react";
import StudentSidebar from "./StudentSidebar"; // ✅ Ensure correct path

export default function StudentDashboard() {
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
        <StudentSidebar />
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
            src="/student.jpg"
            alt="Karpagam College"
            style={{
              width: "100%",
              maxHeight: "300px",
              objectFit: "cover",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
              marginBottom: "30px",
            }}
          />

          {/* Welcome Section */}
          const data = await res.json();
          setUser(data);
          <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>Welcome, data.name 👋</h1>
          <p style={{ fontSize: "18px", marginBottom: "30px" }}>
            Your dashboard is your gateway to mentorship, resources, and opportunities that help you grow and succeed.
          </p>

          {/* Highlights Section */}
          <h2 style={{ fontSize: "28px", marginBottom: "10px" }}>🎯 Student Highlights</h2>
          <ul style={{ fontSize: "18px", lineHeight: "1.8" }}>
            <li>🤝 <strong>Mentorship:</strong> Connect with alumni for career guidance and support</li>
            <li>📚 <strong>Resources:</strong> Access study materials, workshops, and career tools</li>
            <li>🎓 <strong>Opportunities:</strong> Explore internships, scholarships, and events</li>
          </ul>
        </div>
      </div>
    </div>
  );
}