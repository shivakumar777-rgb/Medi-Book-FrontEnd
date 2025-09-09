// src/components/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar" style={{ width: "220px", background: "#1e1e2f", color: "#fff", padding: "20px" }}>
      <h2>Medibook</h2>
      <nav>
        <NavLink to="/home" style={{ display: "block", margin: "10px 0", color: "#fff" }}>Home</NavLink>
        <NavLink to="/book-test" style={{ display: "block", margin: "10px 0", color: "#fff" }}>Book Test</NavLink>
        <NavLink to="/reports" style={{ display: "block", margin: "10px 0", color: "#fff" }}>Reports</NavLink>
        <NavLink to="/profile" style={{ display: "block", margin: "10px 0", color: "#fff" }}>Profile</NavLink>
        <NavLink to="/notifications" style={{ display: "block", margin: "10px 0", color: "#fff" }}>Notifications</NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
