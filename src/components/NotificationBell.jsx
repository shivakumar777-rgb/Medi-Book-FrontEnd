// src/components/NotificationBell.jsx
import React, { useState, useEffect, useRef } from "react";
import { getNotifications } from "../services/api";

const NotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const bellRef = useRef();

  // Fetch notifications on load
  useEffect(() => {
    const fetchData = async () => {
      const data = await getNotifications();
      setNotifications(data);
    };
    fetchData();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (bellRef.current && !bellRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={bellRef} style={{ position: "relative", display: "inline-block" }}>
      {/* Bell Icon */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "transparent",
          border: "none",
          fontSize: "24px",
          cursor: "pointer",
          position: "relative",
        }}
      >
        🔔
        {notifications.length > 0 && (
          <span
            style={{
              position: "absolute",
              top: "0px",
              right: "0px",
              background: "red",
              color: "white",
              borderRadius: "50%",
              padding: "2px 6px",
              fontSize: "12px",
            }}
          >
            {notifications.length}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            marginTop: "10px",
            width: "250px",
            background: "white",
            border: "1px solid #ccc",
            borderRadius: "8px",
            boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
            zIndex: 1000,
          }}
        >
          {notifications.length > 0 ? (
            <ul style={{ listStyle: "none", margin: 0, padding: "10px" }}>
              {notifications.map((note, index) => (
                <li
                  key={index}
                  style={{
                    padding: "8px",
                    borderBottom: "1px solid #eee",
                    fontSize: "14px",
                  }}
                >
                  {note.message || note}
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ padding: "10px", fontSize: "14px" }}>
              No new notifications
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
