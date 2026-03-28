import React, { useState } from 'react';
import './Services.css';
import webdevImg from '../assets/webdev1.jpg';
import dsaImg from '../assets/dsa1.jpg';
import coreImg from '../assets/core1.jpg';

const Services = () => {
  const [showAlert, setShowAlert] = useState(false);

  const handleCardClick = () => {
    const userId = sessionStorage.getItem('userId');
    if (!userId) {
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 3000);
    }
  };

  const cards = [
    {
      img: webdevImg,
      title: 'Web Development',
      desc: 'Learn frontend and backend development using the latest tech stack.',
    },
    {
      img: dsaImg,
      title: 'DSA & CP',
      desc: 'Sharpen your problem-solving skills and crack coding interviews.',
    },
    {
      img: coreImg,
      title: 'Core Subjects',
      desc: 'Master DBMS, OS, CN, and other core subjects with curated content.',
    },
  ];

  return (
    <section className="hc-services-section" id="services">
      <h2 className="hc-services-heading">Our Services</h2>
      <p className="hc-services-subtitle">
        We provide resources to help you grow in every technical domain.
      </p>

     {showAlert && (
  <div className="manual-alert">
    Please login or signup first!
  </div>
)}


      <div className="hc-services-cards">
        {cards.map((card, index) => (
          <div
            className="hc-service-card"
            key={index}
            onClick={handleCardClick}
          >
            <img src={card.img} alt={card.title} />
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
