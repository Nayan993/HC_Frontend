// src/components/CPPResources.js
import React from 'react';
import './CPPResources.css';
import jennyimg from "../assets/jeny.jpg"
import apnacllgimg from "../assets/apnacollegec.jpeg"
import harryimg from '../assets/codeharryc.jpg'
const cResources = [
  {
    title: 'C Course by Jenny',
    img: jennyimg,
    link: 'https://youtube.com/playlist?list=PLdo5W4Nhv31a8UcMN9-35ghv8qyFWD9_S&si=GSCgIC_jI878Oc2T',
  },
  {
    title: 'C Course by Apna College',
    img: apnacllgimg,
    link: 'https://youtu.be/irqbmMNs2Bo?si=Kvn2yUT3W-HYTqLA',
  },
  {
    title: 'C Course by Code With Harry',
    img: harryimg,
    link: 'https://youtube.com/playlist?list=PLu0W_9lII9aiXlHcLx-mDH1Qul38wD3aR&si=axCNUUWRmg9n7slv',
  },

];

const CProgResources = () => {
  return (
    <section className="cpp-section" id="#cpp">
      <h2 className="cpp-heading">C Resources</h2>
      <div className="cpp-cards-container">
        {cResources.map((resource, index) => (
          <div className="cpp-card" key={index}>
            <img src={resource.img} alt={resource.title} className="cpp-card-img" />
            <h3>{resource.title}</h3>
            <a
              href={resource.link}
              target="_blank"
              rel="noopener noreferrer"
              className="cpp-link"
            >
              Take me there
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CProgResources;
