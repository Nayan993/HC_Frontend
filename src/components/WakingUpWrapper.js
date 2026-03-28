import React, { useEffect, useState } from 'react';
import WakingUpScreen from './WakingUpScreen'; // ✅ path to your WakingUpScreen
import axios from 'axios';

const WakingUpWrapper = ({ children }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkBackend = async () => {
      try {
        // 🔃 Simulate delay so screen is visible even on localhost
        await new Promise((res) => setTimeout(res, 2000));

        await axios.get('https://your-backend-url.com/api/ping');
        setLoading(false);
      } catch (error) {
        // Show loading screen anyway, then redirect logic will handle it
        setLoading(false);
      }
    };

    checkBackend();
  }, []);

  return loading ? <WakingUpScreen /> : children;
};

export default WakingUpWrapper;
