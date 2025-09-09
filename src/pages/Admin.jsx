// src/pages/AdminPage.jsx
import React, { useState, useEffect } from "react";
import {
  uploadReport,
  getReports,
  sendNotification,
  getNotifications,
} from "../services/api";

const AdminPage = () => {
  const [file, setFile] = useState(null);
  const [reportMessage, setReportMessage] = useState("");
  const [notificationMessage, setNotificationMessage] = useState("");
  const [reports, setReports] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Load reports + notifications on page load
  useEffect(() => {
    fetchReports();
    fetchNotifications();
  }, []);

  const fetchReports = async () => {
    const res = await getReports();
    setReports(res || []);
  };

  const fetchNotifications = async () => {
    const res = await getNotifications();
    setNotifications(res || []);
  };

  const handleUpload = async () => {
    if (!file) {
      setReportMessage("❌ Please choose a file first.");
      return;
    }
    const res = await uploadReport(file);
    setReportMessage(res);
    fetchReports(); // Refresh reports list
  };

  const handleSendNotification = async () => {
    if (!notificationMessage.trim()) {
      alert("Enter a notification message");
      return;
    }
    const res = await sendNotification(notificationMessage);
    if (res.success !== false) {
      setNotificationMessage("");
      fetchNotifications();
    } else {
      alert("❌ Failed to send notification");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>👨‍💼 Admin Dashboard</h2>

      {/* Upload Report Section */}
      <section style={{ marginBottom: "2rem" }}>
        <h3>📂 Upload Report</h3>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button onClick={handleUpload} style={{ marginLeft: "10px" }}>
          Upload Report
        </button>
        {reportMessage && <p>{reportMessage}</p>}
        <ul>
          {reports.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </section>

      {/* Notifications Section */}
      <section>
        <h3>🔔 Send Notification</h3>
        <textarea
          rows="3"
          cols="40"
          value={notificationMessage}
          onChange={(e) => setNotificationMessage(e.target.value)}
          placeholder="Write your notification here..."
        />
        <br />
        <button onClick={handleSendNotification} style={{ marginTop: "10px" }}>
          Send Notification
        </button>

        <h4 style={{ marginTop: "1rem" }}>📜 Existing Notifications:</h4>
        <ul>
          {notifications.length > 0 ? (
            notifications.map((n, i) => <li key={i}>{n.message}</li>)
          ) : (
            <p>No notifications yet</p>
          )}
        </ul>
      </section>
    </div>
  );
};

export default AdminPage;
