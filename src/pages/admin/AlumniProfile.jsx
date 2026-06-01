import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";

export default function AlumniProfile() {
  const [alumni, setAlumni] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedAlumni, setSelectedAlumni] = useState(null);

  useEffect(() => {
    const fetchAlumni = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/alumni/all");
        const enriched = await Promise.all(
          res.data.map(async (a) => {
            try {
              const imgRes = await axios.get(`http://localhost:8080/api/alumni/${a.id}/image`);
              return { ...a, image: `data:image/jpeg;base64,${imgRes.data}` };
            } catch {
              return { ...a, image: null };
            }
          })
        );
        setAlumni(enriched);
      } catch (err) {
        console.error("Error fetching alumni:", err);
      }
    };

    fetchAlumni();
  }, []);

  const filtered = alumni.filter((a) =>
    a.name?.toLowerCase().includes(search.toLowerCase()) ||
    a.course?.toLowerCase().includes(search.toLowerCase()) ||
    a.batch?.toLowerCase().includes(search.toLowerCase())
  );

  const handleViewProfile = async (id) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/alumni/${id}`);
      const imgRes = await axios.get(`http://localhost:8080/api/alumni/${id}/image`);
      setSelectedAlumni({ ...res.data, image: `data:image/jpeg;base64,${imgRes.data}` });
    } catch (err) {
      console.error("Error fetching alumni details:", err);
    }
  };

  const handleBack = () => {
    setSelectedAlumni(null);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#e6f2ff" }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: "30px" }}>
        {!selectedAlumni ? (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ color: "#003366" }}>Alumni Profile</h2>
              <button style={{
                backgroundColor: "#0077cc",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "5px",
                fontSize: "14px",
                cursor: "pointer"
              }}>
                Add User
              </button>
            </div>

            <div style={{
              backgroundColor: "#fff",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)",
              marginTop: "20px"
            }}>
              <input
                type="text"
                placeholder="Search....."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  padding: "10px",
                  width: "100%",
                  borderRadius: "4px",
                  border: "2px solid #0077cc",
                  fontSize: "14px",
                  marginBottom: "15px"
                }}
              />

              <h3 style={{ color: "#003366", marginBottom: "10px" }}>Alumni List</h3>
              <div style={{
                border: "2px solid #0077cc",
                borderRadius: "8px",
                padding: "15px",
                backgroundColor: "#f9f9f9",
                maxHeight: "500px",
                overflowY: "auto"
              }}>
                {filtered.length === 0 ? (
                  <p style={{ fontSize: "15px", color: "#222" }}>No alumni found.</p>
                ) : (
                  filtered.map((a) => (
                    <div key={a.id} style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 0",
                      borderBottom: "1px solid #ccc"
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                        <div style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "50%",
                          backgroundColor: "#333",
                          backgroundImage: a.image ? `url(${a.image})` : "none",
                          backgroundSize: "cover",
                          backgroundPosition: "center"
                        }} />
                        <div>
                          <div style={{ fontWeight: "bold", fontSize: "16px", color: "#003366" }}>
                            {a.name || "Name not available"}
                          </div>
                          <div style={{ fontSize: "14px", color: "#222" }}>{a.course} • {a.batch}</div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleViewProfile(a.id)}
                        style={{
                          backgroundColor: "#0077cc",
                          color: "#fff",
                          padding: "6px 12px",
                          border: "none",
                          borderRadius: "4px",
                          fontSize: "13px",
                          cursor: "pointer"
                        }}
                      >
                        View Profile
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        ) : (
          <div>
            <button onClick={handleBack} style={{
              backgroundColor: "#ccc",
              color: "#333",
              padding: "8px 16px",
              border: "none",
              borderRadius: "4px",
              fontSize: "13px",
              cursor: "pointer",
              marginBottom: "20px"
            }}>
              ← Back to List
            </button>

            <div style={{
              backgroundColor: "#fff",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)"
            }}>
              <img
                src={selectedAlumni.image}
                alt="Profile"
                style={{ width: "120px", borderRadius: "50%", marginBottom: "20px" }}
              />
              <p style={{ fontSize: "20px", color: "#222" }}>
                <strong>Name:</strong> {selectedAlumni.name || "Name not available"}
              </p>
              <p style={{ fontSize: "20px", color: "#222" }}><strong>Course:</strong> {selectedAlumni.course}</p>
              <p style={{ fontSize: "20px", color: "#222" }}><strong>Batch:</strong> {selectedAlumni.batch}</p>
              <p style={{ fontSize: "20px", color: "#222" }}><strong>Email:</strong> {selectedAlumni.email}</p>
              <p style={{ fontSize: "20px", color: "#222" }}><strong>Designation:</strong> {selectedAlumni.designation}</p>
              <p style={{ fontSize: "20px", color: "#222" }}><strong>Company:</strong> {selectedAlumni.company}</p>
          
            </div>
          </div>
        )}
      </div>
    </div>
  );
}