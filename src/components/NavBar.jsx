import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      backgroundColor: "#0077cc",
      padding: "10px 20px",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <h2>MediBook</h2>
      <div>
        <Link to="/book-test" style={{ color: "white", marginRight: "15px" }}>Book Test</Link>
        <Link to="/reports" style={{ color: "white", marginRight: "15px" }}>Reports</Link>
        <Link to="/" style={{ color: "white" }}>Logout</Link>
      </div>
    </nav>
  );
}

export default Navbar;
