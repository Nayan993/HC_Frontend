import React from 'react';
import './ManualAlert.css';

const ManualAlert = ({ message }) => {
  return (
    <div className="manual-alert">
      <p>{message}</p>
    </div>
  );
};

export default ManualAlert;
