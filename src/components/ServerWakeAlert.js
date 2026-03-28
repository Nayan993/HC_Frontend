import React from 'react';
import './ServerWakeAlert.css';

const ServerWakeAlert = ({ timeout = false }) => {
  return (
    <div className="server-wake-alert">
      {!timeout ? (
        <p>
          Checking network security
          <span className="blinking-dots">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </p>
      ) : (
        <p className="timeout-alert">
          ❌ Timeout! Please try again later.
        </p>
      )}
    </div>
  );
};

export default ServerWakeAlert;
