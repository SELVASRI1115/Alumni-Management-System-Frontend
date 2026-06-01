import React, { useEffect, useState } from "react";
import AlumniSidebar from "../alumni/AlumniSidebar";
import axios from "axios";

export default function AlumniEvents() {
  const [events, setEvents] = useState([]);
  const [registering, setRegistering] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/events");
        setEvents(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error fetching events:", err);
        setError("Failed to load events.");
      }
    };

    fetchEvents();
  }, []);

  const handleRegisterClick = (eventId) => {
    setRegistering(eventId);
    setFormData({ name: "", email: "", phone: "" });
    setError(null);
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email) {
      alert("Name and email are required.");
      return;
    }

    try {
      await axios.post(`http://localhost:8080/api/events/${registering}/participate`, formData);
      alert(`Successfully registered for event ID ${registering}`);
      setRegistering(null);
    } catch (err) {
      console.error("Registration failed:", err);
      alert("Registration failed.");
    }
  };

  const now = new Date();
  const upcomingEvents = events.filter(e => new Date(e.date) >= now);
  const completedEvents = events.filter(e => new Date(e.date) < now);

  const inputStyle = {
    padding: "10px",
    margin: "6px 0",
    width: "100%",
    borderRadius: "4px",
    border: "2px solid #0077cc",
    fontSize: "14px"
  };

  const buttonStyle = {
    backgroundColor: "#0077cc",
    color: "#fff",
    padding: "8px 12px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold"
  };

  const thStyle = {
    backgroundColor: "#0077cc",
    color: "#ffffff",
    padding: "10px",
    fontSize: "16px",
    border: "2px solid #0077cc"
  };

  const tdStyle = {
    padding: "10px",
    fontSize: "15px",
    border: "2px solid #0077cc",
    color: "#333333"
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f0f8ff" }}>
      <AlumniSidebar />
      <div style={{ flex: 1, padding: "20px" }}>
        <h1 style={{ color: "#003366" }}>Events</h1>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <h2 style={{ color: "#0055aa", marginTop: "30px" }}>Upcoming Events</h2>
        {upcomingEvents.length === 0 ? (
          <p>No upcoming events.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "#ffffff", border: "2px solid #06243aff" }}>
            <thead>
              <tr>
                <th style={thStyle}>Title</th>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {upcomingEvents.map(event => (
                <tr key={event.id}>
                  <td style={tdStyle}>{event.title}</td>
                  <td style={tdStyle}>{new Date(event.date).toLocaleDateString()}</td>
                  <td style={tdStyle}>
                    <button onClick={() => handleRegisterClick(event.id)} style={buttonStyle}>
                      Register
                    </button>
                    {registering === event.id && (
                      <div style={{ marginTop: "10px" }}>
                        <input
                          type="text"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          style={inputStyle}
                        />
                        <input
                          type="email"
                          placeholder="Your Email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          style={inputStyle}
                        />
                        <input
                          type="text"
                          placeholder="Phone (optional)"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          style={inputStyle}
                        />
                        <button onClick={handleSubmit} style={{ ...buttonStyle, marginTop: "10px" }}>
                          Submit
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <h2 style={{ color: "#0055aa", marginTop: "40px" }}>Completed Events</h2>
        {completedEvents.length === 0 ? (
          <p>No completed events.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "#ffffff", border: "2px solid #0077cc" }}>
            <thead>
              <tr>
                <th style={thStyle}>Title</th>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
              {completedEvents.map(event => (
                <tr key={event.id}>
                  <td style={tdStyle}>{event.title}</td>
                  <td style={tdStyle}>{new Date(event.date).toLocaleDateString()}</td>
                  <td style={tdStyle}>✅ Completed</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}