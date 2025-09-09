// src/pages/Profile.jsx
import React from "react";

const Profile = () => {
  // Later you can fetch these details dynamically from backend
  const user = {
    name: "Siva Kumar",
    username: "siva_kumar777",
    email: "sivakumar@example.com",
    phone: "+91 98765 43210",
    bio: "Passionate learner | Java Full Stack Developer | Exploring AI & IoT.",
    avatar: "https://avatars.githubusercontent.com/u/9919?s=200&v=4", // Replace with your pic
    joinDate: "September 2025",
    streak: 5,
    points: 120,
  };

  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "2rem" }}>
      {/* Top Section */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1.5rem",
          padding: "1.5rem",
          borderRadius: "12px",
          background: "linear-gradient(135deg, #6e8efb, #a777e3)",
          color: "white",
        }}
      >
        <img
          src={user.avatar}
          alt="avatar"
          style={{ width: "120px", height: "120px", borderRadius: "50%" }}
        />
        <div>
          <h2 style={{ margin: 0 }}>{user.name}</h2>
          <p style={{ margin: "4px 0" }}>@{user.username}</p>
          <p style={{ margin: "4px 0", fontStyle: "italic" }}>{user.bio}</p>
          <small>Joined {user.joinDate}</small>
        </div>
      </div>

      {/* Stats Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          marginTop: "1.5rem",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h3>{user.streak} 🔥</h3>
          <p>Day Streak</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <h3>{user.points} ⭐</h3>
          <p>Points</p>
        </div>
        <div style={{ textAlign: "center" }}>
          <h3>10 ✅</h3>
          <p>Tests Booked</p>
        </div>
      </div>

      {/* Details Section */}
      <div
        style={{
          marginTop: "2rem",
          padding: "1.5rem",
          border: "1px solid #ddd",
          borderRadius: "12px",
        }}
      >
        <h3>Personal Information</h3>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Bio:</strong> {user.bio}</p>
      </div>

      {/* Action Buttons */}
      <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
        <button
          style={{
            padding: "0.7rem 1.2rem",
            backgroundColor: "#6e8efb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          ✏️ Edit Profile
        </button>
        <button
          style={{
            padding: "0.7rem 1.2rem",
            backgroundColor: "#ff4b5c",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
