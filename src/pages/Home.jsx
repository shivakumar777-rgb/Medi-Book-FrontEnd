// src/pages/Home.jsx
import React from "react";

const Home = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #11998e, #38ef7d)",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 20px",
        fontFamily: "'Montserrat', sans-serif",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "4rem",
          fontWeight: "900",
          letterSpacing: "4px",
          marginBottom: "15px",
          textShadow: "0 8px 15px rgba(0, 0, 0, 0.3)",
        }}
      >
        MediBook Portal
      </h1>
      <p
        style={{
          maxWidth: 700,
          fontSize: "1.5rem",
          fontWeight: "500",
          marginBottom: "40px",
          lineHeight: 1.5,
          textShadow: "0 3px 6px rgba(0, 0, 0, 0.2)",
        }}
      >
        Your trusted platform for booking medical tests and managing reports with ease.
      </p>

      {/* Navigation Buttons */}
      <div
        style={{
          display: "flex",
          gap: 30,
          flexWrap: "wrap",
          justifyContent: "center",
          width: "100%",
          maxWidth: 650,
        }}
      >
        {[
          { text: "🏠 Home", href: "/" },
          { text: "📝 Register", href: "/register" },
          { text: "🔑 Login", href: "/login" },
          { text: "🧪 Book Test", href: "/book-test" },
          { text: "📄 Reports", href: "/reports" },
        ].map(({ text, href }) => (
          <a
            key={href}
            href={href}
            style={{
              flex: "1 1 130px",
              padding: "14px 24px",
              fontWeight: "600",
              fontSize: "1.1rem",
              color: "#11998e",
              backgroundColor: "#fff",
              borderRadius: 40,
              boxShadow: "0 8px 24px rgba(17, 153, 142, 0.25)",
              textDecoration: "none",
              userSelect: "none",
              transition: "all 0.3s ease",
              textAlign: "center",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = "#38ef7d";
              e.currentTarget.style.color = "#fff";
              e.currentTarget.style.boxShadow = "0 12px 32px rgba(56, 239, 125, 0.6)";
              e.currentTarget.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = "#fff";
              e.currentTarget.style.color = "#11998e";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(17, 153, 142, 0.25)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {text}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Home;
