import React, { useEffect, useState } from "react";
import StudentSidebar from './StudentSidebar';
import axios from "axios";

export default function StudentMentorship() {
  const [events, setEvents] = useState([]);
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudent();
    fetchEvents();
  }, []);

  const fetchStudent = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/students");
      if (res.data.length > 0) {
        const latest = res.data[res.data.length - 1];
        setStudent(latest);
      }
    } catch (err) {
      console.error("Error fetching student:", err);
    }
  };

  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/mentorship-events");
      const sorted = res.data.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
      setEvents(sorted);
    } catch (err) {
      console.error("Error fetching events:", err);
    }
    setLoading(false);
  };

  const registerForEvent = async (eventId) => {
    if (!student) {
      alert("Student profile not loaded.");
      return;
    }

    try {
      await axios.post(`http://localhost:8080/api/mentorship-events/${eventId}/register`, {
        name: student.name,
        email: student.email,
        department: student.department,
        year: student.year
      });
      alert("Successfully registered for the event!");
      fetchEvents(); // refresh count
    } catch (err) {
      console.error("Error registering:", err.response?.data || err.message);
      alert("Registration failed: " + (err.response?.data || "Unknown error"));
    }
  };

  const styles = {
    container: { display: "flex", minHeight: "100vh", backgroundColor: "#e6f2ff", fontFamily: "Arial, sans-serif" },
    content: { flex: 1, padding: "40px", backgroundColor: "#fff", borderRadius: "10px", margin: "20px" },
    heading: { fontSize: "26px", fontWeight: "bold", marginBottom: "30px", color: "#003366" },
    card: {
      border: "1px solid #0077cc",
      padding: "20px",
      borderRadius: "10px",
      backgroundColor: "#f9f9f9",
      color: "#222",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
    },
    label: { fontWeight: "bold", color: "#003366" },
    link: { color: "#0077cc", textDecoration: "underline" },
    button: {
      marginTop: "10px",
      padding: "10px 20px",
      backgroundColor: "#0077cc",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer"
    },
    disabledButton: {
      marginTop: "10px",
      padding: "10px 20px",
      backgroundColor: "#ccc",
      color: "#666",
      border: "none",
      borderRadius: "5px",
      cursor: "not-allowed"
    }
  };

  return (
    <div style={styles.container}>
      <StudentSidebar />
      <div style={styles.content}>
        <h1 style={styles.heading}>Mentorship Events</h1>

        {loading ? (
          <p>Loading events...</p>
        ) : events.length === 0 ? (
          <p>No mentorship events available.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {events.map(event => {
              const isFull = event.registeredCount >= event.maxParticipants;
              return (
                <div key={event.id} style={styles.card}>
                  <h2 style={{ marginBottom: "10px", color: "#003366" }}>{event.title}</h2>
                  <p>{event.description}</p>
                  <p><span style={styles.label}>Start:</span> {event.startDate}</p>
                  <p><span style={styles.label}>End:</span> {event.endDate}</p>
                  <p><span style={styles.label}>Max Participants:</span> {event.maxParticipants}</p>
                  <p><span style={styles.label}>Registered:</span> {event.registeredCount}</p>
                  <p><span style={styles.label}>Spots Left:</span> {event.maxParticipants - event.registeredCount}</p>
                  <p>
                    <span style={styles.label}>Join Link:</span>{' '}
                    <a href={event.joinLink} target="_blank" rel="noopener noreferrer" style={styles.link}>
                      {event.joinLink}
                    </a>
                  </p>
                  <button
                    onClick={() => registerForEvent(event.id)}
                    disabled={isFull}
                    style={isFull ? styles.disabledButton : styles.button}
                  >
                    {isFull ? "Event Full" : "Register"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}