// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import BookTest from "./pages/BookTest";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Reports from "./pages/Reports";

const App = () => {
  return (
    <Router>
      {/* ✅ Modern Navigation Bar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 40px",
          background: "linear-gradient(90deg, #4facfe, #00f2fe)",
          color: "#fff",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        {/* Logo */}
        <h2
          style={{
            margin: 0,
            fontWeight: "900",
            letterSpacing: "1px",
            fontSize: "1.6rem",
          }}
        >
          MediBook Portal
        </h2>

        {/* Modern Button Group */}
        <div
          style={{
            display: "flex",
            gap: "25px",
            background: "rgba(255,255,255,0.1)",
            padding: "10px 20px",
            borderRadius: "40px",
          }}
        >
          <NavButton to="/">🏠 Home</NavButton>
          <NavButton to="/register">📝 Register</NavButton>
          <NavButton to="/login">🔑 Login</NavButton>
          <NavButton to="/book-test">🧪 Book Test</NavButton>
          <NavButton to="/reports">📄 Reports</NavButton>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/book-test" element={<BookTest />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </Router>
  );
};

// ✅ Custom Styled NavButton Component
const NavButton = ({ to, children }) => (
  <NavLink
    to={to}
    style={({ isActive }) => ({
      padding: "10px 18px",
      borderRadius: "25px",
      textDecoration: "none",
      fontWeight: "600",
      fontSize: "0.95rem",
      color: isActive ? "#4facfe" : "#fff",
      backgroundColor: isActive ? "#fff" : "transparent",
      transition: "all 0.3s ease",
    })}
  >
    {children}
  </NavLink>
);

export default App;
