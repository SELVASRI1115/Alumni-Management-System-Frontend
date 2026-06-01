import React from "react";
import AdminSidebar from "./AdminSidebar"; // ✅ Same folder

export default function AdminDashboard() {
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
        <AdminSidebar />
      </div>

      {/* ✅ Scrollable Dashboard Content */}
      <div
        style={{
          marginLeft: "250px", // Matches sidebar width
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
            src="/karpagam.jpg"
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
          <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>Welcome, Admin 🎉</h1>
          <p style={{ fontSize: "18px", marginBottom: "30px" }}>
            This dashboard helps you manage alumni, events, donations, and more with clarity and control.
          </p>

          {/* Overview Section */}
          <h2 style={{ fontSize: "28px", marginBottom: "10px" }}>📊 Overview</h2>
          <p style={{ fontSize: "18px" }}>
            Quick stats of alumni, students, events, and donations will appear here once data is integrated.
          </p>
        </div>
      </div>
    </div>
  );
}