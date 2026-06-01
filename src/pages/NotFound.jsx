import React from "react";
import { Link } from "react-router-dom";


export default function NotFound() {
  return (
    <div className="content" style={{ textAlign: "center", paddingTop: "100px" }}>
      <h1>404 - Page Not Found</h1>
      <Link to="/login">
        <button>Back to Home</button>
      </Link>
    </div>
  );
}
