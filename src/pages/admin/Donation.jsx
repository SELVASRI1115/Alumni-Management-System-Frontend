import React, { useEffect, useState } from "react";
import AdminSidebar from "./AdminSidebar";
import axios from "axios";

const adminId = 2;

export default function Donation() {
  const [donations, setDonations] = useState([]);
  const [title, setTitle] = useState("");
  const [purpose, setPurpose] = useState("");
  const [amount, setAmount] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:8080/api/donations");
      setDonations(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to fetch donations:", err);
      setDonations([]);
    }
    setLoading(false);
  };

  const addOrUpdateDonation = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:8080/api/donations/${editId}`, {
          title,
          purpose,
          amount,
        });
        alert("Donation updated successfully!");
      } else {
        await axios.post(`http://localhost:8080/api/donations/${adminId}`, {
          title,
          purpose,
          amount,
        });
        alert("Donation added successfully!");
      }
      setTitle("");
      setPurpose("");
      setAmount("");
      setEditId(null);
      fetchDonations();
    } catch (err) {
      console.error("Failed to add/update donation:", err);
      alert("Failed to add/update donation.");
    }
  };

  const startEdit = (donation) => {
    setEditId(donation.id || donation._id);
    setTitle(donation.title || "");
    setPurpose(donation.purpose || "");
    setAmount(donation.amount || "");
  };

  const deleteDonation = async (id) => {
    if (window.confirm("Are you sure you want to delete this donation?")) {
      try {
        await axios.delete(`http://localhost:8080/api/donations/${id}`);
        alert("Donation deleted successfully!");
        fetchDonations();
      } catch (err) {
        console.error("Failed to delete donation:", err);
        alert("Failed to delete donation.");
      }
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#e6f2ff" }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: "40px", backgroundColor: "#fff", borderRadius: "10px", margin: "20px" }}>
        <h1 style={{ color: "#003366", marginBottom: "20px" }}>Manage Donations</h1>

        {/* Add/Edit Form */}
        <div style={{
          backgroundColor: "#f9f9f9",
          padding: "20px",
          borderRadius: "8px",
          border: "2px solid #0077cc",
          marginBottom: "30px"
        }}>
          <h2 style={{ color: "#003366" }}>{editId ? "Update Donation" : "Add New Donation"}</h2>
          <form onSubmit={addOrUpdateDonation} style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            <input
              type="text"
              placeholder="Donation For"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{
                flex: "1",
                padding: "10px",
                borderRadius: "4px",
                border: "2px solid #0077cc",
                fontSize: "14px"
              }}
            />
            <input
              type="text"
              placeholder="Purpose"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              required
              style={{
                flex: "1",
                padding: "10px",
                borderRadius: "4px",
                border: "2px solid #0077cc",
                fontSize: "14px"
              }}
            />
            <input
              type="number"
              placeholder="Amount Needed"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              style={{
                flex: "1",
                padding: "10px",
                borderRadius: "4px",
                border: "2px solid #0077cc",
                fontSize: "14px"
              }}
            />
            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" style={{
                backgroundColor: "#0077cc",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "5px",
                fontSize: "14px",
                cursor: "pointer"
              }}>
                {editId ? "Update Donation" : "Add Donation"}
              </button>
              {editId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditId(null);
                    setTitle("");
                    setPurpose("");
                    setAmount("");
                  }}
                  style={{
                    backgroundColor: "#ccc",
                    color: "#333",
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "5px",
                    fontSize: "14px",
                    cursor: "pointer"
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Donation List */}
        <div style={{
          backgroundColor: "#f9f9f9",
          padding: "20px",
          borderRadius: "8px",
          border: "2px solid #0077cc"
        }}>
          <h2 style={{ color: "#003366", marginBottom: "15px" }}>Donation List</h2>
          {loading ? (
            <p>Loading donations...</p>
          ) : (
            <div>
              {donations.length === 0 ? (
                <p>No donations found.</p>
              ) : (
                donations.map((d) => (
                  <div key={d.id || d._id} style={{
                    backgroundColor: "#eef",
                    padding: "15px",
                    borderRadius: "6px",
                    marginBottom: "15px",
                    border: "1px solid #0077cc"
                  }}>
                    <div style={{ marginBottom: "10px" }}>
                      <strong style={{ fontSize: "16px", color: "#003366" }}>{d.title}</strong><br />
                      <span style={{ fontSize: "14px", color: "#222" }}>
                        Purpose: {d.purpose} | Amount: ₹{d.amount}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button onClick={() => startEdit(d)} style={{
                        backgroundColor: "#0077cc",
                        color: "#fff",
                        padding: "6px 12px",
                        border: "none",
                        borderRadius: "4px",
                        fontSize: "13px",
                        cursor: "pointer"
                      }}>
                        Edit
                      </button>
                      <button onClick={() => deleteDonation(d.id || d._id)} style={{
                        backgroundColor: "#cc0000",
                        color: "#fff",
                        padding: "6px 12px",
                        border: "none",
                        borderRadius: "4px",
                        fontSize: "13px",
                        cursor: "pointer"
                      }}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}