import React, { useEffect, useState } from "react";
import AdminSidebar from "./AdminSidebar";
import axios from "axios";

const adminId = 3;

export default function EventsManagement() {
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [visibleRegistrations, setVisibleRegistrations] = useState({});
  const [participantsMap, setParticipantsMap] = useState({});

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:8080/api/events");
      setEvents(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to fetch events:", err);
      setEvents([]);
    }
    setLoading(false);
  };

  const fetchParticipants = async (eventId) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/events/${eventId}/participants`);
      console.log("Fetched participants:", res.data);
      setParticipantsMap((prev) => ({ ...prev, [eventId]: res.data }));
    } catch (err) {
      console.error("Failed to fetch participants:", err);
      setParticipantsMap((prev) => ({ ...prev, [eventId]: [] }));
    }
  };

  const toggleRegistrations = async (eventId) => {
    const isVisible = visibleRegistrations[eventId];
    if (!isVisible && participantsMap[eventId] === undefined) {
      await fetchParticipants(eventId);
    }
    setVisibleRegistrations((prev) => ({
      ...prev,
      [eventId]: !prev[eventId]
    }));
  };

  const addOrUpdateEvent = async (e) => {
    e.preventDefault();
    const formattedDate = date ? date + "T00:00:00" : "";
    try {
      if (editId) {
        await axios.put(`http://localhost:8080/api/events/${editId}`, { title, date: formattedDate });
        alert("Event updated successfully!");
      } else {
        await axios.post(`http://localhost:8080/api/events/${adminId}`, { title, date: formattedDate });
        alert("Event added successfully!");
      }
      setTitle("");
      setDate("");
      setEditId(null);
      fetchEvents();
    } catch (err) {
      console.error("Failed to add/update event:", err);
      alert("Failed to add/update event.");
    }
  };

  const startEdit = (event) => {
    const id = event.id || event._id;
    setEditId(id);
    setTitle(event.title || "");
    setDate(event.date ? event.date.slice(0, 10) : "");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#e6f2ff" }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: "40px", backgroundColor: "#fff", borderRadius: "10px", margin: "20px" }}>
        <h1 style={{ color: "#003366", marginBottom: "20px" }}>Manage Events</h1>

        {/* Add/Edit Form */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "20px", borderRadius: "8px", border: "2px solid #0077cc", marginBottom: "30px" }}>
          <h2 style={{ color: "#003366" }}>{editId ? "Update Event" : "Add New Event"}</h2>
          <form onSubmit={addOrUpdateEvent} style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            <input type="text" placeholder="Event Title" value={title} onChange={(e) => setTitle(e.target.value)} required
              style={{ flex: "1", padding: "10px", borderRadius: "4px", border: "2px solid #0077cc", fontSize: "14px" }} />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required
              style={{ flex: "1", padding: "10px", borderRadius: "4px", border: "2px solid #0077cc", fontSize: "14px" }} />
            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" style={{ backgroundColor: "#0077cc", color: "#fff", padding: "10px 20px", border: "none", borderRadius: "5px", fontSize: "14px", cursor: "pointer" }}>
                {editId ? "Update Event" : "Add Event"}
              </button>
              {editId && (
                <button type="button" onClick={() => { setEditId(null); setTitle(""); setDate(""); }}
                  style={{ backgroundColor: "#ccc", color: "#333", padding: "10px 20px", border: "none", borderRadius: "5px", fontSize: "14px", cursor: "pointer" }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Event List */}
        <div style={{ backgroundColor: "#f9f9f9", padding: "20px", borderRadius: "8px", border: "2px solid #0077cc" }}>
          <h2 style={{ color: "#003366", marginBottom: "15px" }}>Event List</h2>
          {loading ? (
            <p>Loading events...</p>
          ) : (
            <div>
              {events.length === 0 ? (
                <p>No events found.</p>
              ) : (
                events.map((event) => {
                  const eventId = event.id || event._id;
                  return (
                    <div key={eventId} style={{ marginBottom: "30px", paddingBottom: "15px", borderBottom: "1px solid #0077cc" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <strong style={{ fontSize: "16px", color: "#003366" }}>{event.title}</strong><br />
                          <span style={{ fontSize: "14px", color: "#222" }}>
                            {event.date ? new Date(event.date).toLocaleDateString() : ""}
                          </span>
                        </div>
                        <div style={{ display: "flex", gap: "10px" }}>
                          <button onClick={() => startEdit(event)} style={{ backgroundColor: "#0077cc", color: "#fff", padding: "6px 12px", border: "none", borderRadius: "4px", fontSize: "13px", cursor: "pointer" }}>
                            Edit
                          </button>
                          <button onClick={() => toggleRegistrations(eventId)} style={{ backgroundColor: "#00aa88", color: "#fff", padding: "6px 12px", border: "none", borderRadius: "4px", fontSize: "13px", cursor: "pointer" }}>
                            {visibleRegistrations[eventId] ? "Hide Registrations" : "View Registrations"}
                          </button>
                        </div>
                      </div>

                      {/* Registered Alumni */}
                      {visibleRegistrations[eventId] && (
                        <div style={{ marginTop: "15px", backgroundColor: "#eef", padding: "15px", borderRadius: "6px" }}>
                      
                          <h4 style={{ color: "#003366", marginBottom: "10px" }}>Registered Alumni:</h4>
                          {participantsMap[eventId]?.length > 0 ? (
                            <ul style={{ listStyleType: "none", paddingLeft: 0 }}>
                              {participantsMap[eventId].map((r, idx) => (
                                <li key={idx} style={{
                                  padding: "8px",
                                  borderBottom: "1px solid #0077cc",
                                  marginBottom: "5px"
                                }}>
                                  <span style={{ color: "#222", fontWeight: "600" }}>Name:</span> {r.full_name || r.name || "N/A"}<br />
                                  <span style={{ color: "#222", fontWeight: "600" }}>Email:</span> {r.email || "N/A"}<br />
                                  <span style={{ color: "#222", fontWeight: "600" }}>Phone:</span> {r.mobile || r.phone || r.contact || "N/A"}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p style={{ color: "#cc0000" }}>
                              No alumni have registered for this event yet.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
