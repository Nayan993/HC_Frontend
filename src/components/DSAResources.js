// src/components/DSAResources.js
import React from 'react';
import './DSAResources.css';
import DsaImg from '../assets/dsaseris1.jpg';
import StriverImg from '../assets/striverdsa.jpg';
import ApanacollegeImg from '../assets/apnacollege.jpg';


const dsaCourses = [
  {
    title: 'Resource 1',
    img: DsaImg,
    link: 'https://youtube.com/playlist?list=PLDzeHZWIZsTryvtXdMr6rPh4IDexB5NIA&si=eZsVR-ev6HLF7CcV',
  },
  {
    title: 'Resource 2',
    img: StriverImg,
    link: 'https://youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz&si=6fps4HRDNxtFGnXo',
  },
  {
    title: 'Resource 3',
    img: ApanacollegeImg,
    link: 'https://youtube.com/playlist?list=PLfqMhTWNBTe137I_EPQd34TsgV6IO55pt&si=gQvKtllRP_3LItqK',
  },
];

const DSAResources = () => {
  return (
    <section className="dsa-section" id="#dsa">
      <h2 className="dsa-heading">DSA Resources</h2>
      <div className="dsa-cards-container">
        {dsaCourses.map((course, index) => (
          <div className="dsa-card" key={index}>
            <img src={course.img} alt={course.title} className="dsa-card-img" />
            <h3>{course.title}</h3>
            <a href={course.link} target="_blank" rel="noopener noreferrer" className="dsa-link">
              Take me there
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DSAResources;
