import React from 'react';
import './ResourcesSection.css';
import { useNavigate } from 'react-router-dom';

// Import images
import frontendImg from '../assets/frontend.jpeg';
import backendImg from '../assets/backend.webp';
import androidImg from '../assets/android.webp';
import iosImg from '../assets/ios.webp';
import dsaImg from '../assets/dsa1.jpg';
import cpImg from '../assets/cp.jpg';
import cplusImg from '../assets/c++.jpg'
import cimg from '../assets/c.png'
import linuximg from '../assets/linux.png'
const resources = [
  {
    title: 'C Programming',
    subtitle: 'Access to free C resources',
    image: cimg,
    link: '/resources/cprog',
  },
    {
    title: 'C++ Programming',
    subtitle: 'Access to free C++ resources',
    image: cplusImg,
    link: '/resources/c++',
  },
  {
    title: 'Data Structures & Algorithms',
    subtitle: 'Access to free DSA resources',
    image: dsaImg,
    link: '/resources/dsa',
  },
    
  {
    title: 'Competitive Programming',
    subtitle: 'Access to free CP resources',
    image: cpImg,
    link: '/resources/cp',
  },

  
  {
    title: 'Linux & Unix',
    subtitle: 'Access to free Linux & Unix resources',
    image:linuximg,
    link: '/resources/linux',
  },
  {
    
    title: 'Frontend Development',
    subtitle: 'Access to free frontend resources',
    image: frontendImg,
    link: '/resources/frontend',
  },
  {
    title: 'Backend Development',
    subtitle: 'Access to free backend resources',
    image: backendImg,
    link: '/resources/backend',
  },
  {
    title: 'Android Development',
    subtitle: 'Access to free Android resources',
    image: androidImg,
    link: '/resources/android',
  },
  {
    title: 'iOS Development',
    subtitle: 'Access to free iOS resources',
    image: iosImg,
    link: '/resources/ios',
  },

];

const ResourcesSection = () => {
  const navigate = useNavigate();

  return (
    <div className="resources-container" id="coding">
      <h2 className="resources-heading">Coding Resources</h2>
      <p className="resources-subheading">Explore and learn with free curated materials across tech domains.</p>

      <div className="resources-grid">
        {resources.map((res, index) => (
          <div
            key={index}
            className="resource-card"
            onClick={() => navigate(res.link)}
          >
            <img src={res.image} alt={res.title} className="resource-image" />
            <h3 className="resource-title">{res.title}</h3>
            <p className="resource-subtitle">{res.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResourcesSection;
