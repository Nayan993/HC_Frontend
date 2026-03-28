

import React, { useEffect, useState } from 'react';
import './Testimonials.css';
import axios from 'axios';
import TestimonialAlert from './TestimonialAlert'; // Import the alert component

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [formData, setFormData] = useState({ name: '', qualification: '', message: '' });
  const [alertMsg, setAlertMsg] = useState('');
  const [alertType, setAlertType] = useState(''); // 'success' or 'error'

  const fetchTestimonials = async () => {
    try {
      const res = await axios.get('https://hc-backend1.onrender.com/api/testimonials');
      setTestimonials(res.data);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://hc-backend1.onrender.com/api/testimonials', formData);
      await fetchTestimonials();
      setCurrentIndex(0);
      setFormData({ name: '', qualification: '', message: '' });
      setAlertMsg('Testimonial submitted successfully!');
      setAlertType('success');
    } catch (error) {
      console.error('Error submitting testimonial:', error);
      setAlertMsg('Failed to submit testimonial. Please try again later.');
      setAlertType('error');
    }

    setTimeout(() => {
      setAlertMsg('');
      setAlertType('');
    }, 4000);
  };

  return (
    <section className="testimonials-section" id="testi1">
      <h2>Testimonials</h2>
      <p className='testimonials-section-para'>What our users say about us</p>
      <div className="testimonial-container">
        <div className="testimonial-left">
          {testimonials.length > 0 && (
            <div className="testimonial-card fade">
              <p>"{testimonials[currentIndex].message}"</p>
              <span>~ {testimonials[currentIndex].name}</span>
              <small>{testimonials[currentIndex].qualification}</small>
            </div>
          )}
        </div>
        <div className="testimonial-right">
          <h3>Add Testimonials</h3>
          <p className='testimonials-section-para'>No login required</p>

          {/* Alert component */}
          {alertMsg && <TestimonialAlert message={alertMsg} type={alertType} />}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              required
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              type="text"
              placeholder="Qualification"
              value={formData.qualification}
              required
              onChange={e => setFormData({ ...formData, qualification: e.target.value })}
            />
            <textarea
              placeholder="Your Message"
              value={formData.message}
              required
              onChange={e => setFormData({ ...formData, message: e.target.value })}
            />
            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
