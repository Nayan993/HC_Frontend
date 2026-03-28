// src/components/CPResources.js
import React from 'react';
import './CPResources.css';
import LinuxImg from '../assets/linuxhero.jpg'
import CodeCamp from '../assets/codecamplinux.avif'
import Edureka from '../assets/edureka.avif'
const LinuxResource = [
  {
    title: 'Linux Zero To Hero Course',
    img: LinuxImg,
    link: 'https://youtube.com/playlist?list=PL0tP8lerTbX3eUtBFS0Ir4_aFqKuXWjYZ&si=zLJAfuT6T3b4du2O',
  },
  {
    title: 'Linux Course By Code Camp',
    img:CodeCamp,
    link: 'https://youtu.be/sWbUDq4S6Y8?si=iZFpEG4qrXHmGHxg',
  },
   {
    title: 'Linux Course By EduReka',
    img:Edureka,
    link: 'https://www.youtube.com/live/bz0ZCUv5rYo?si=UUT6uuEVKs7j5vml',
  },
  
];

const LinuxResources = () => {
  return (
    <section className="cp-section" id="#cp">
      <h2 className="cp-heading">Linux & Unix Resources</h2>
      <div className="cp-cards-container">
        {LinuxResource.map((resource, index) => (
          <div className="cp-card" key={index}>
            <img src={resource.img} alt={resource.title} className="cp-card-img" />
            <h3>{resource.title}</h3>
            <a
              href={resource.link}
              target="_blank"
              rel="noopener noreferrer"
              className="cp-link"
            >
              Take me there
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LinuxResources;
