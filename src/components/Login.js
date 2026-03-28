import React, { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';
import ServerWakeAlert from './ServerWakeAlert'; // ✅ Import added

export default function Login({ onClose }) {
  const [usePhone, setUsePhone] = useState(false);
  const [formData, setFormData] = useState({ emailOrPhone: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [alertVisible, setAlertVisible] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const [otpAlert, setOtpAlert] = useState(null);

  const [forgotMode, setForgotMode] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpData, setOtpData] = useState({ email: '', otp: '', newPassword: '', confirmPassword: '' });

  const [showWakeAlert, setShowWakeAlert] = useState(false); // ✅
  const [wakeTimeout, setWakeTimeout] = useState(false);


  const navigate = useNavigate();

  const handleLoginChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleOtpChange = (e) => setOtpData({ ...otpData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowWakeAlert(true);
    setWakeTimeout(false);
    let completed = false;

    const fallbackTimeout = setTimeout(() => {
      if (!completed) {
        setShowWakeAlert(false);
        setWakeTimeout(true); // trigger timeout alert
        setAlertVisible(true); // show generic alert too
      }
    }, 55000);

    try {
      const payload = { emailOrPhone: formData.emailOrPhone, password: formData.password };
      const res = await fetch('https://hc-backend1.onrender.com/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      clearTimeout(fallbackTimeout);
      completed = true;
      setShowWakeAlert(false);
      setWakeTimeout(false);

      const data = await res.json();
      if (res.ok && data.message === 'Login successful') {
        sessionStorage.setItem('userId', data.user.id);
        setSuccessVisible(true);
        setTimeout(() => {
          setSuccessVisible(false);
          navigate('/dashboard');
        }, 1500);
      } else {
        setAlertVisible(true);
      }
    } catch (err) {
      clearTimeout(fallbackTimeout);
      completed = true;
      setShowWakeAlert(false);
      setWakeTimeout(false);
      console.error('Login error:', err);
      setAlertVisible(true);
    }
  };

  const sendOtp = async () => {
    try {
      const res = await fetch('https://hc-backend1.onrender.com/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: otpData.email }),
      });
      const data = await res.json();
      if (res.ok) {
        setOtpSent(true);
        setOtpAlert({ type: 'success', message: 'OTP sent successfully!' });
      } else {
        setOtpAlert({ type: 'error', message: data.message || 'Failed to send OTP' });
      }
    } catch (err) {
      console.error('OTP send error:', err);
      setOtpAlert({ type: 'error', message: 'Network error while sending OTP' });
    }
  };

  const verifyOtp = async () => {
    try {
      const res = await fetch('https://hc-backend1.onrender.com/api/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: otpData.email, otp: otpData.otp }),
      });
      const data = await res.json();
      if (res.ok) {
        setOtpVerified(true);
        setOtpAlert({ type: 'success', message: 'OTP verified successfully!' });
      } else {
        setOtpAlert({ type: 'error', message: data.message || 'OTP verification failed' });
      }
    } catch (err) {
      console.error('OTP verify error:', err);
    }
  };

  const updatePassword = async () => {
    if (otpData.newPassword !== otpData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    try {
      const res = await fetch('https://hc-backend1.onrender.com/api/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: otpData.email, newPassword: otpData.newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccessVisible(true);
        setTimeout(() => {
          setSuccessVisible(false);
          setForgotMode(false);
          setOtpSent(false);
          setOtpVerified(false);
        }, 2000);
      } else alert(data.message || 'Password update failed');
    } catch (err) {
      console.error('Password update error:', err);
    }
  };

  return (
    <div className="login-overlay">
      <div className="login-card">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>{forgotMode ? 'Reset Password' : 'Login'}</h2>

        {!forgotMode ? (
          <form onSubmit={handleSubmit}>
            <input
              type={usePhone ? 'text' : 'email'}
              name="emailOrPhone"
              placeholder={usePhone ? 'Phone Number' : 'Email'}
              required
              onChange={handleLoginChange}
            />
            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                required
                onChange={handleLoginChange}
              />
              <span className="toggle-eye" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? '🙈' : '👁️'}
              </span>
            </div>
            <div className="login-switch-mode">
              <span onClick={() => setUsePhone(!usePhone)}>
                {usePhone ? 'Switch to Email' : 'Switch to Phone'}
              </span>
              <span style={{ float: 'right', cursor: 'pointer' }} onClick={() => setForgotMode(true)}>
                Forgot password?
              </span>
            </div>
            <button type="submit">Login</button>
          </form>
        ) : (
          <>
            {!otpSent && (
              <div className="forgot-step">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  onChange={handleOtpChange}
                  value={otpData.email}
                  required
                />
                <button onClick={sendOtp}>Send OTP</button>
              </div>
            )}
            {otpAlert && (
              <div className={`login-${otpAlert.type === 'success' ? 'success' : 'alert'}`}>
                <span>{otpAlert.message}</span>
              </div>
            )}
            {otpSent && !otpVerified && (
              <div className="forgot-step">
                <div className="otp-inputs">
                  {[...Array(6)].map((_, i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength="1"
                      className="otp-block"
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9]/g, '');
                        if (!value) return;

                        const otpArray = otpData.otp.padEnd(6).split('');
                        otpArray[i] = value;
                        setOtpData({ ...otpData, otp: otpArray.join('') });

                        const nextInput = document.getElementById(`otp-${i + 1}`);
                        if (nextInput) nextInput.focus();
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Backspace' && !e.target.value && i > 0) {
                          const prevInput = document.getElementById(`otp-${i - 1}`);
                          if (prevInput) prevInput.focus();
                        }
                      }}
                      id={`otp-${i}`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => {
                    if (otpData.otp.length !== 6 || !/^\d{6}$/.test(otpData.otp)) {
                      setOtpAlert({ type: 'error', message: 'Please enter a valid 6-digit OTP' });
                      return;
                    }
                    verifyOtp();
                  }}
                >
                  Verify OTP
                </button>
              </div>
            )}
            {otpVerified && (
              <div className="forgot-step">
                <div className="password-wrapper">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    name="newPassword"
                    placeholder="New Password"
                    onChange={handleOtpChange}
                    required
                  />
                  <span className="toggle-eye" onClick={() => setShowNewPassword(!showNewPassword)}>
                    {showNewPassword ? '🙈' : '👁️'}
                  </span>
                </div>
                <div className="password-wrapper">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    onChange={handleOtpChange}
                    required
                  />
                  <span className="toggle-eye" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? '🙈' : '👁️'}
                  </span>
                </div>
                <button onClick={updatePassword}>Update Password</button>
              </div>
            )}
          </>
        )}

        {alertVisible && (
          <div className="login-alert">
            <span>User not found or incorrect password</span>
          </div>
        )}
        
        {showWakeAlert && !wakeTimeout && <ServerWakeAlert />}
        {wakeTimeout && <ServerWakeAlert timeout={true} />}
        {/* ✅ Show blinking dots alert */}
        {successVisible && (
          <div className="login-success-alert">
            <span>🎉 Success!</span>
          </div>
        )}

      </div>
    </div>
  );
}
