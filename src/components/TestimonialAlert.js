import React from 'react';
import './TestimonialAlert.css';

const TestimonialAlert = ({ message, type }) => {
  return (
    <div className={`testimonial-alert ${type === 'success' ? 'success' : 'error'}`}>
      <p>{message}</p>
    </div>
  );
};

export default TestimonialAlert;
