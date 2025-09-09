
import React from "react";
import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Header */}
      <header style={{ background: "#0077b6", color: "#fff", padding: "10px 20px" }}>
        <h1>Medibook Portal</h1>
        <nav>
          <Link to="/" style={{ marginRight: "15px", color: "#fff" }}>Login</Link>
          <Link to="/register" style={{ marginRight: "15px", color: "#fff" }}>Register</Link>
          <Link to="/book-test" style={{ marginRight: "15px", color: "#fff" }}>Book Test</Link>
          <Link to="/reports" style={{ color: "#fff" }}>Reports</Link>
        </nav>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "20px", background: "#f1f1f1" }}>
        <Outlet /> {/* Render routed pages here */}
      </main>

      {/* Footer */}
      <footer style={{ background: "#023e8a", color: "#fff", textAlign: "center", padding: "10px" }}>
        © 2025 Medibook · Built with ❤️
      </footer>
    </div>
  );
};

export default Layout;
