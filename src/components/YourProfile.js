

import React, { useState, useEffect } from 'react';
import './YourProfile.css';
import TestimonialAlert from './TestimonialAlert'; // Import the alert component

const YourProfile = ({ onClose }) => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: '',
    profilePicUrl: '',
    leetcode: ''
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [leetcodeUsername, setLeetcodeUsername] = useState('');

  const [alertMsg, setAlertMsg] = useState('');
  const [alertType, setAlertType] = useState('error'); // 'success' or 'error'
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      const userId = sessionStorage.getItem('userId');
      if (!userId) return;

      try {
        const res = await fetch('https://hc-backend1.onrender.com/api/profile', {
          method: 'GET',
          credentials: 'include',
          headers: { 'x-user-id': userId },
        });

        const data = await res.json();
        setUser(data);
        setLeetcodeUsername(data.leetcode || '');

        setPreviewUrl(
          data.profilePicUrl
            ? `https://hc-backend1.onrender.com/${data.profilePicUrl}`
            : 'https://hc-backend1.onrender.com/uploads/defaultprofile.webp'
        );
      } catch (err) {
        console.error('Failed to fetch user data:', err);
      }
    };

    fetchUserData();
  }, []);

  const triggerAlert = (msg, type = 'error') => {
    setAlertMsg(msg);
    setAlertType(type);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    const userId = sessionStorage.getItem('userId');
    if (!selectedFile || !userId) return;

    const formData = new FormData();
    formData.append('profilePic', selectedFile);

    try {
      const res = await fetch('https://hc-backend1.onrender.com/api/upload-profile-pic', {
        method: 'POST',
        body: formData,
        credentials: 'include',
        headers: { 'x-user-id': userId },
      });

      const data = await res.json();

      if (data.profilePicUrl) {
        const fullUrl = `https://hc-backend1.onrender.com/${data.profilePicUrl}`;
        setPreviewUrl(fullUrl);
        setUser((prev) => ({ ...prev, profilePicUrl: data.profilePicUrl }));
        triggerAlert('✅ Profile picture updated successfully', 'success');
      } else {
        triggerAlert('❌ Failed to update profile picture', 'error');
      }
    } catch (err) {
      console.error('Upload error:', err);
      triggerAlert('❌ Server error while uploading', 'error');
    }
  };

  const handleLeetcodeUpdate = async () => {
    const userId = sessionStorage.getItem('userId');
    if (!leetcodeUsername || !userId) return;

    try {
      const res = await fetch('https://hc-backend1.onrender.com/api/update-leetcode', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': userId,
        },
        body: JSON.stringify({ leetcode: leetcodeUsername }),
      });

      const data = await res.json();

      if (res.ok) {
        setUser((prev) => ({ ...prev, leetcode: leetcodeUsername }));
        triggerAlert('✅ LeetCode username updated successfully', 'success');
      } else {
        triggerAlert(`❌ ${data.message || 'Failed to update LeetCode username'}`, 'error');
      }
    } catch (err) {
      console.error('LeetCode update error:', err);
      triggerAlert('❌ Server error while updating LeetCode username', 'error');
    }
  };

  const handleLogout = () => {
    fetch('https://hc-backend1.onrender.com/api/logout', {
      method: 'POST',
      credentials: 'include',
    }).then(() => {
      sessionStorage.removeItem('userId');
      window.location.href = '/';
    });
  };

  return (
    <div className="profile-card-container">
      {showAlert && <TestimonialAlert message={alertMsg} type={alertType} />}

      <div className="profile-card">
        <button className="profile-close-btn" onClick={onClose}>X</button>

        <div className="profile-left">
          <div className="profile-pic-container">
            <img src={previewUrl} alt="Profile" className="profile-pic" />
            <input type="file" onChange={handleFileChange} />
            <button className="profile-save-btn" onClick={handleSave}>Save</button>
          </div>
        </div>

        <div className="profile-right">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>

          <div className="leetcode-update-section">
            <p><strong>LeetCode Username:</strong></p>
            <input
              type="text"
              value={leetcodeUsername}
              onChange={(e) => setLeetcodeUsername(e.target.value)}
              placeholder="Update your LeetCode ID"
              className="leetcode-input"
            />
            <button className="profile-save-btn" onClick={handleLeetcodeUpdate}>Update</button>
          </div>

          <button className="profile-logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </div>
  );
};

export default YourProfile;
