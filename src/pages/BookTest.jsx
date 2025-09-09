import React, { useState } from "react";
import { bookTest } from "../services/api";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "../components/CheckoutForm";

const stripePromise = loadStripe("pk_test_1234567890abcdef"); // your Stripe publishable key

const BookTest = () => {
  const [formData, setFormData] = useState({
    patientName: "",
    age: "",
    gender: "",
    bloodGroup: "",
    testName: "",
    bookingDate: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBookTest = async () => {
    const res = await bookTest(formData);
    if (res.success) {
      setMessage(`✅ Test booked successfully! ID: ${res.data.id}`);
      setFormData({
        patientName: "",
        age: "",
        gender: "",
        bloodGroup: "",
        testName: "",
        bookingDate: "",
      });
    } else {
      setMessage(`❌ Booking failed: ${res.message}`);
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: 600, margin: "0 auto" }}>
      <h2>Book a Test</h2>
      <input name="patientName" placeholder="Patient Name" value={formData.patientName} onChange={handleChange} />
      <input name="age" type="number" placeholder="Age" value={formData.age} onChange={handleChange} />
      <input name="gender" placeholder="Gender" value={formData.gender} onChange={handleChange} />
      <input name="bloodGroup" placeholder="Blood Group" value={formData.bloodGroup} onChange={handleChange} />
      <input name="testName" placeholder="Test Name" value={formData.testName} onChange={handleChange} />
      <input name="bookingDate" type="date" value={formData.bookingDate} onChange={handleChange} />
      <button onClick={handleBookTest} style={{ marginTop: 15, padding: "10px 20px" }}>
        Book Test
      </button>
      {message && <p>{message}</p>}

      {/* Stripe Payment Section */}
      <hr style={{ margin: "40px 0" }} />
      <h3>Complete Payment</h3>
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
};

export default BookTest;
