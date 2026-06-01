import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function Sidebar() {
  const { user, logout } = useAuth();

  // Do not render if user is not available
  if (!user) return null;

  const links = {
    admin: [
      { to: "/admin/dashboard", label: "Dashboard" },
      { to: "/admin/events", label: "Events" },
      { to: "/admin/alumni", label: "Alumni Profiles" },
      { to: "/admin/donations", label: "Donations" },
      { to: "/admin/jobs", label: "Jobs" },
    ],
    alumni: [
      { to: "/alumni/dashboard", label: "Dashboard" },
      { to: "/alumni/profile", label: "My Profile" },
      { to: "/alumni/events", label: "Events" },
      { to: "/alumni/donations", label: "Donations" },
      { to: "/alumni/jobs", label: "Jobs" },
    ],
    student: [
      { to: "/student/dashboard", label: "Dashboard" },
      { to: "/student/profile", label: "My Profile" },
      { to: "/student/mentorship", label: "Mentorship" },
    ],
  };

  return (
    <div className="sidebar">
      <h2>{user.role.toUpperCase()}</h2>
      {links[user.role]?.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          {link.label}
        </NavLink>
      ))}
      <button style={{ marginTop: "20px" }} onClick={logout}>
        Logout
      </button>
    </div>
  );
}
