import React from "react";
import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="content" style={{ textAlign: "center", paddingTop: "100px" }}>
      <h1>🚫 Unauthorized</h1>
      <p>You don’t have permission to view this page.</p>
      <Link to="/login">
        <button>Go to Login</button>
      </Link>
    </div>
  );
}
