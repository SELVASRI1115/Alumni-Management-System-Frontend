import React from "react";
import { Routes, Route, Navigate, BrowserRouter } from "react-router-dom";
import { useAuth } from "./AuthContext";

// Auth Pages
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPages";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import EventsManagement from "./pages/admin/EventsManagement";
import Jobs from "./pages/admin/Jobs";
import AlumniProfile from "./pages/admin/AlumniProfile";
import Donation from "./pages/admin/Donation";

// Alumni
import AlumniDashboard from "./pages/alumni/AlumniDashboard";
import AlumniEvents from "./pages/alumni/AlumniEvents";
import AlumniJobs from "./pages/alumni/AlumniJobs";
import AlumniDonation from "./pages/alumni/AlumniDonation";
import AlumniProfileAlumni from "./pages/alumni/AlumniProfile";
import AlumniMentorship from "./pages/alumni/AlumniMentorship";

// Student
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentProfile from "./pages/student/StudentProfile";
import StudentMentorship from "./pages/student/StudentMentorship";

// 🔒 Protected Route
function ProtectedRoute({ children, role }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" />;

  if (role && user.role.toLowerCase() !== role.toLowerCase())
    return <Navigate to="/unauthorized" />;

  return children;
}

export default function App() {
  return (
  
    <Routes>
      {/* Auth */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Admin */}
      <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/events" element={<ProtectedRoute role="admin"><EventsManagement /></ProtectedRoute>} />
      <Route path="/admin/alumni" element={<ProtectedRoute role="admin"><AlumniProfile /></ProtectedRoute>} />
      <Route path="/admin/donations" element={<ProtectedRoute role="admin"><Donation /></ProtectedRoute>} />
      <Route path="/admin/jobs" element={<ProtectedRoute role="admin"><Jobs /></ProtectedRoute>} />

      {/* Alumni */}
      <Route path="/alumni/dashboard" element={<ProtectedRoute role="alumni"><AlumniDashboard /></ProtectedRoute>} />
      <Route path="/alumni/profile" element={<ProtectedRoute role="alumni"><AlumniProfileAlumni /></ProtectedRoute>} />
      <Route path="/alumni/events" element={<ProtectedRoute role="alumni"><AlumniEvents /></ProtectedRoute>} />
      <Route path="/alumni/donations" element={<ProtectedRoute role="alumni"><AlumniDonation /></ProtectedRoute>} />
      <Route path="/alumni/jobs" element={<ProtectedRoute role="alumni"><AlumniJobs /></ProtectedRoute>} />
      <Route path="/alumni/mentorship" element={<ProtectedRoute role="alumni"><AlumniMentorship /></ProtectedRoute>} />

  <Route path="/profile/:id" element={<AlumniProfile />} />

      {/* Student */}
      <Route path="/student/dashboard" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
      <Route path="/student/profile" element={<ProtectedRoute role="student"><StudentProfile /></ProtectedRoute>} />
      <Route path="/student/mentorship" element={<ProtectedRoute role="student"><StudentMentorship /></ProtectedRoute>} />

      {/* Fallback */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  
  );
}
