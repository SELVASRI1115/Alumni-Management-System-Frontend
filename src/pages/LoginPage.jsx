import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../AuthContext"; // 👈 import useAuth

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth(); // 👈 get login from context

  const handleLogin = async () => {
    try {
      const data = await login(email, password); // 👈 use context login
      console.log("Logged in user:", data); // 👈 Add this line
      // Redirect based on role
      if (data.role && data.role.toLowerCase() === "admin") {
        navigate("/admin/dashboard");
      } else if (data.role && data.role.toLowerCase() === "alumni") {
        navigate("/alumni/dashboard");
      } else {
        navigate("/student/dashboard");
      }
    } catch (err) {
      // Error already handled in AuthContext
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#121212",
      }}
    >
      <div
        style={{
          background: "#1e1e1e",
          padding: "40px",
          borderRadius: "12px",
          width: "350px",
          boxShadow: "0 8px 16px rgba(0,0,0,0.5)",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={handleLogin}
          style={{
            marginTop: "15px",
            padding: "10px",
            width: "100%",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#007bff",
            color: "#fff",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Login
        </button>

        <p style={{ marginTop: "15px", fontSize: "14px" }}>
          Don't have an account?{" "}
          <Link
            to="/signup"
            style={{ color: "#00d4ff", textDecoration: "none" }}
          >
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "6px",
  border: "1px solid #444",
  backgroundColor: "#2a2a2a",
  color: "#fff",
};

export default Login;