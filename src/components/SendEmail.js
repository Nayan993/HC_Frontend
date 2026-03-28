import React, { useState, useEffect } from "react";
import "./SendEmail.css";

const SendEmail = () => {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [showComponent, setShowComponent] = useState(false);
  const [alert, setAlert] = useState({ message: "", type: "" });

  const userId = sessionStorage.getItem("userId");
  const ownerId = "688d1952d227f606380b6913";

  useEffect(() => {
    if (userId === ownerId) {
      setShowComponent(true);
    }
  }, [userId]);

  const showAlert = (message, type) => {
    setAlert({ message, type });
    setTimeout(() => {
      setAlert({ message: "", type: "" });
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://hc-backend1.onrender.com/api/email/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-user-id": userId, // ✅ same auth method as assignments
          },
          body: JSON.stringify({ subject, message }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        showAlert("✅ Email sent successfully!", "success");
        setSubject("");
        setMessage("");
      } else {
        showAlert(`❌ Failed: ${data.message}`, "error");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      showAlert("❌ Something went wrong!", "error");
    }
  };

  if (!showComponent) return null;

  return (
    <div className="send-email-container">
      <h2>📧 Send Email</h2>

      {/* ✅ Custom Alert */}
      {alert.message && (
        <div
          className={`custom-alert ${
            alert.type === "success" ? "success" : "error"
          }`}
        >
          {alert.message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        />
        <textarea
          placeholder="Enter Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button type="submit">Send Email</button>
      </form>
    </div>
  );
};

export default SendEmail;
