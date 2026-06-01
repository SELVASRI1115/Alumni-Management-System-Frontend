import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // 🔹 Signup function
  const signup = async (name, email, password, role) => {
    try {
      const res = await fetch("http://localhost:8080/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }), // 👈 must match backend fields
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Signup failed");
      }

      const data = await res.json();
      setUser(data);
      alert("Signup successful! Welcome " + data.name);
    } catch (err) {
      console.error("Signup error:", err);
      alert("Signup failed! " + err.message);
    }
  };

  // 🔹 Login function
 
const login = async (email, password) => {
  try {
    const res = await fetch("http://localhost:8080/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || "Login failed");
    }

    const data = await res.json();
    setUser(data);
    alert("Login successful! Welcome " + data.name);
    return data; // 👈 ADD THIS LINE
  } catch (err) {
    console.error("Login error:", err);
    alert("Login failed! " + err.message);
    throw err; // 👈 ADD THIS LINE
  }
};


  const logout = () => {
    setUser(null);
    alert("Logged out!");
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
