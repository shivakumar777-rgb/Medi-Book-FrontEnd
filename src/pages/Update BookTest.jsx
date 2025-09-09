import React, { useState } from "react";
import { bookTest } from "../services/api";

const BookTest = () => {
  const [testName, setTestName] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [message, setMessage] = useState("");

  const handleBookTest = async () => {
    const res = await bookTest({ testName, bookingDate });
    setMessage(res.data.success
      ? `✅ Test booked successfully! Booking ID: ${res.data.bookingId}`
      : `❌ Booking failed: ${res.data.message}`
    );
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h2>Book a Test</h2>
      <input
        type="text"
        placeholder="Test Name"
        value={testName}
        onChange={(e) => setTestName(e.target.value)}
        style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
      />
      <input
        type="date"
        value={bookingDate}
        onChange={(e) => setBookingDate(e.target.value)}
        style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
      />
      <button onClick={handleBookTest} style={{ padding: "10px 20px" }}>Book Test</button>
      {message && <p style={{ marginTop: "15px" }}>{message}</p>}
    </div>
  );
};

export default BookTest;
