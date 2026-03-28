
import React, { useState } from 'react';
import './Signup.css';
import { useNavigate } from 'react-router-dom';
import ServerWakeAlert from './ServerWakeAlert'; // Import the wake alert component

export default function Signup({ onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    gender: '',
    leetcode: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);
  const [policyAlert, setPolicyAlert] = useState('');

  // New states for wake alert and timeout handling:
  const [alertVisible, setAlertVisible] = useState(false); // generic alert
  const [wakeTimeout, setWakeTimeout] = useState(false); // timeout-specific alert
  const [showWakeAlert, setShowWakeAlert] = useState(false); // blinking dots alert

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value.trim() });
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone) => /^\d{10}$/.test(phone);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isChecked) {
      setPolicyAlert('Please accept the Privacy Policy to continue.');
      return;
    }

    if (!validateEmail(formData.email)) {
      setErrorMessage('Please enter a valid email address');
      return;
    }

    if (!validatePhone(formData.phone)) {
      setErrorMessage('Please enter a valid 10-digit phone number');
      return;
    }

    setShowWakeAlert(true);
    setWakeTimeout(false);
    setAlertVisible(false);
    setErrorMessage('');
    let completed = false;

    const fallbackTimeout = setTimeout(() => {
      if (!completed) {
        setShowWakeAlert(false);
        setWakeTimeout(true); // show timeout alert
        setAlertVisible(true); // show generic alert too
      }
    }, 55000); // 55 seconds fallback timeout

    try {
      const res = await fetch('https://hc-backend1.onrender.com/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      clearTimeout(fallbackTimeout);
      completed = true;
      setShowWakeAlert(false);
      setWakeTimeout(false);

      const data = await res.json();

      if (res.ok) {
        setSuccessVisible(true);
        sessionStorage.setItem('userId', data.user.id);
        setTimeout(() => {
          setSuccessVisible(false);
          navigate('/dashboard');
        }, 1500);
      } else {
        setAlertVisible(true);
        setErrorMessage(data.message || 'Signup failed');
      }
    } catch (err) {
      clearTimeout(fallbackTimeout);
      completed = true;
      setShowWakeAlert(false);
      setWakeTimeout(false);
      setAlertVisible(true);
      setErrorMessage('Server error. Please try again later.');
      console.error('Error during signup:', err);
    }
  };

  return (
    <div className="signup-overlay">
      <div className="signup-card">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" required onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" required onChange={handleChange} />
          <input type="text" name="phone" placeholder="Phone Number" required onChange={handleChange} />
          <input type="text" name="college" placeholder="College" required onChange={handleChange} />
          <select name="gender" required onChange={handleChange}>
            <option value="">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input type="text" name="leetcode" placeholder="LeetCode Username (optional)" onChange={handleChange} />
          <div className="password-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              required
              onChange={handleChange}
            />
            <span className="toggle-eye" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? '🙈' : '👁️'}
            </span>
          </div>

          <div className="signup-privacy-check">
            <input
              type="checkbox"
              id="privacy"
              checked={isChecked}
              onChange={(e) => {
                setIsChecked(e.target.checked);
                setPolicyAlert('');
              }}
            />
            <label htmlFor="privacy">
              I agree to the <span className="signup-privacy-link" onClick={() => setShowPolicy(true)}>Privacy Policy</span>
            </label>
          </div>

          {policyAlert && <div className="signup-alert policy-alert">{policyAlert}</div>}

          <button type="submit">Sign Up</button>
        </form>

        {/* Show blinking dots alert only if wakeTimeout is false */}
        {showWakeAlert && !wakeTimeout && <ServerWakeAlert />}

        {/* Show timeout alert only if wakeTimeout is true */}
        {wakeTimeout && <ServerWakeAlert timeout={true} />}

        {/* Show generic error alert only if alertVisible is true and wakeTimeout is false */}
        {alertVisible && !wakeTimeout && errorMessage && (
          <div className="signup-alert">
            <span>{errorMessage}</span>
            <button onClick={() => setAlertVisible(false)} className="login-alert-close">×</button>
          </div>
        )}


        {successVisible && (
          <div className="signup-success-alert">
            <span>🎉 Signup successful! Redirecting...</span>
            <button onClick={() => setSuccessVisible(false)} className="login-alert-close">×</button>
          </div>
        )}

        {showPolicy && (
          <div className="signup-policy-popup">
            <div className="signup-policy-card">
              <button className="signup-policy-close" onClick={() => setShowPolicy(false)}>×</button>
              <h3>Guidelines & Policies</h3>
              <ul>
                <li>Please enter your LeetCode username exactly as it appears on LeetCode (case-sensitive).</li>
                <li>Your LeetCode username will be publicly visible in the leaderboard. Do not enter someone else's ID — we don’t verify ownership, and impersonation violates our guidelines.</li>
                <li>We do not promote or sponsor any channel or third-party resource.</li>
                <li>All resources listed here are the most liked by students over time — we do not promote or endorse any specific content.</li>
                <li>
                  If you believe any material violates guidelines, please contact us via
                  <a href="mailto:nayancoder@gmail.com" className="signup-policy-mail"> email</a>.
                </li>
                <li>All resources shared here are completely free of charge.</li>
                <li>We are not responsible if someone demands payment on our behalf.</li>
                <li>Your personal data is handled with care and kept private.</li>
                <li>Please use this platform responsibly and ethically.</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
