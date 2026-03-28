import React, { useState, useEffect } from 'react';
import './FeedbackForm.css';

const FeedbackForm = () => {
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');
  const [alertMsg, setAlertMsg] = useState('');
  const [alertType, setAlertType] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('🔁 Submit triggered');

    const userId = sessionStorage.getItem('userId');

    if (!userId || !category || !message.trim()) {
      setAlertMsg('Please fill in all fields.');
      setAlertType('error');
      return;
    }

    try {
      const res = await fetch('https://hc-backend1.onrender.com/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': userId,
        },
        credentials: 'include',
        body: JSON.stringify({ category, message }),
      });

      const data = await res.json();

      if (res.ok) {
        setAlertMsg('✅ Feedback sent successfully!');
        setAlertType('success');
        setCategory('');
        setMessage('');
      } else {
        setAlertMsg(data.message || '❌ Failed to send feedback.');
        setAlertType('error');
      }
    } catch (err) {
      setAlertMsg('❌ Server error. Try again later.');
      setAlertType('error');
    }
  };

  useEffect(() => {
    if (alertMsg) {
      const timeout = setTimeout(() => {
        setAlertMsg('');
        setAlertType('');
      }, 3000); // 3 seconds
      return () => clearTimeout(timeout);
    }
  }, [alertMsg]);

  return (
    <div className="feedback-section" id="feedback">
      <form className="pure-feedback-form" onSubmit={handleSubmit}>
        <h2 className="feedback-title">Submit Your Feedback</h2>

        {alertMsg && (
          <div className={`feedback-alert ${alertType}`}>
            {alertMsg}
          </div>
        )}

        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select a category</option>
          <option value="Design">Design</option>
          <option value="Login/Signup">Login/Signup</option>
          <option value="Resources">Resources</option>
          <option value="Others">Others</option>
        </select>

        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          rows="6"
          placeholder="Type your feedback here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>

        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default FeedbackForm;
