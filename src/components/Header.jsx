// src/components/Header.jsx
import React from "react";

const Header = ({ toggleSidebar }) => {
  return (
    <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 20px", background: "#f5f5f5", borderBottom: "1px solid #ddd" }}>
      <button onClick={toggleSidebar}>☰</button>
      <h1>Medibook Portal</h1>
      <div>User: siva_kumar777</div>
    </header>
  );
};

export default Header;
