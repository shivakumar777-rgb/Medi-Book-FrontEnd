// src/pages/Notifications.jsx
import React, { useState, useEffect } from "react";
import { fetchNotifications, sendNotification } from "../services/api";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await fetchNotifications();
      setNotifications(data);
    } catch {
      setStatus("❌ Failed to load notifications.");
    }
  };

  const handleSend = async () => {
    try {
      const res = await sendNotification(message);
      setStatus("✅ " + res.message);
      setMessage("");
      loadNotifications();
    } catch (err) {
      setStatus("❌ " + err.message);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>🔔 Notifications</h2>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Write your notification here..."
        style={{ width: "100%", height: "80px", marginBottom: "1rem" }}
      />

      <button onClick={handleSend} style={{ padding: "0.7rem 1.5rem", marginBottom: "1rem" }}>
        Send Notification
      </button>

      <p>{status}</p>

      <h3>📢 All Notifications</h3>
      <ul>
        {notifications.map((n, i) => (
          <li key={i}>{n}</li>
        ))}
      </ul>
    </div>
  );
};

export default Notifications;
