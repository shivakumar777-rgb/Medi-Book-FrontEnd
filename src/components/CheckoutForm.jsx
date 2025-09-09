import React, { useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState("");
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setProcessing(true);
    setMessage("");

    if (!stripe || !elements) {
      setMessage("Stripe.js has not loaded yet.");
      setProcessing(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:9092/api/payments/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 1000 }), // $10 in cents
      });

      const { clientSecret } = await response.json();
      const cardElement = elements.getElement(CardElement);

      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card: cardElement },
      });

      if (error) {
        setMessage(error.message);
      } else if (paymentIntent.status === "succeeded") {
        setMessage("Payment successful! Thank you.");
      }
    } catch (err) {
      setMessage("Payment failed: " + err.message);
    }
    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, marginTop: 20 }}>
      <CardElement options={{ hidePostalCode: true }} />
      <button type="submit" disabled={!stripe || processing} style={{ marginTop: 15 }}>
        {processing ? "Processing..." : "Pay $10"}
      </button>
      {message && (
        <div style={{ marginTop: 15, color: message.includes("successful") ? "green" : "red" }}>
          {message}
        </div>
      )}
    </form>
  );
};

export default CheckoutForm;
