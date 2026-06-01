import React, { useEffect, useState } from "react";
import AlumniSidebar from "../alumni/AlumniSidebar";
import axios from "axios";

export default function AlumniDonation() {
  const [donations, setDonations] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [donationAmount, setDonationAmount] = useState("");

  const fetchDonations = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/donations");
      setDonations(res.data);
    } catch (err) {
      console.error("Error fetching donations:", err);
    }
  };

  const handleDonateClick = (id) => {
    setSelectedId(id);
    setDonationAmount("");
  };

  const submitDonation = async () => {
    if (!donationAmount || isNaN(donationAmount)) {
      alert("Please enter a valid amount.");
      return;
    }

    try {
      await axios.post(`http://localhost:8080/api/donations/${selectedId}`, {
        purpose: "Alumni Contribution",
        amount: donationAmount,
      });
      alert("Donation successful!");
      setSelectedId(null);
      setDonationAmount("");
    } catch (err) {
      console.error("Error submitting donation:", err);
      alert("Donation failed.");
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const styles = {
    container: {
      display: "flex",
      backgroundColor: "#f0f8ff", // light blue background
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
      color: "#222",
    },
    content: {
      flex: 1,
      padding: "30px",
    },
    heading: {
      fontSize: "26px",
      fontWeight: "bold",
      marginBottom: "20px",
    },
    card: {
      backgroundColor: "#fff",
      padding: "20px",
      borderRadius: "8px",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    },
    listItem: {
      marginBottom: "25px",
      fontSize: "16px",
      borderBottom: "1px solid #ddd",
      paddingBottom: "15px",
    },
    button: {
      padding: "8px 12px",
      marginTop: "10px",
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
    },
    input: {
      padding: "8px",
      marginTop: "10px",
      marginRight: "10px",
      borderRadius: "4px",
      border: "1px solid #ccc",
      width: "150px",
    },
  };

  return (
    <div style={styles.container}>
      <AlumniSidebar />
      <div style={styles.content}>
        <h1 style={styles.heading}>Make a Donation</h1>
        <div style={styles.card}>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {donations.map((d) => (
              <li key={d.id || d._id} style={styles.listItem}>
                <div>
                  <p><strong>Purpose:</strong> {d.purpose}</p>
                  <p><strong>Required Amount:</strong> ₹{d.amount}</p>
                </div>

                <button style={styles.button} onClick={() => handleDonateClick(d.id || d._id)}>
                  Donate
                </button>

                {selectedId === (d.id || d._id) && (
                  <div>
                    <input
                      type="number"
                      placeholder="Enter your amount"
                      value={donationAmount}
                      onChange={(e) => setDonationAmount(e.target.value)}
                      style={styles.input}
                    />
                    <button style={styles.button} onClick={submitDonation}>
                      Submit
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}