import React from 'react';
import './BackendResources.css';
import nodeImg from '../assets/node.webp';
import expressImg from '../assets/express.avif';
import mongodbImg from '../assets/mongodb.png';
import sqlImg from '../assets/sql.webp';
import restapiImg from '../assets/restapi.jpg';

const backendCourses = [
  {
    title: 'Node.js Full Course',
    img: nodeImg,
    link: 'https://youtu.be/Oe421EPjeBE?si=sqfz7xMC8SMFEWEY',
  },
  {
    title: 'Express.js Full Course',
    img: expressImg,
    link: 'https://youtu.be/Oe421EPjeBE?si=xeFbGUiJvF41RoPi',
  },
  {
    title: 'MongoDB Full Course',
    img: mongodbImg,
    link: 'https://youtube.com/playlist?list=PL0b6OzIxLPbysebQ-yBd7ZHYGPMuFvvyD&si=ZKdIJaMy-gig07xh',
  },
  {
    title: 'SQL Basics Course',
    img: sqlImg,
    link: 'https://youtu.be/hlGoQC332VM?si=S-GndsHNqeK2tYma',
  },
  {
    title: 'REST API Course',
    img: restapiImg,
    link: 'https://youtu.be/WXsD0ZgxjRw?si=gh02M8OSzypPNQCx',
  },
 
];

const BackendResources = () => {
  return (
    <section className="backend-section" id="#backend">
      <h2 className="backend-heading">Backend Resources</h2>
      <div className="backend-cards-container">
        {backendCourses.map((course, index) => (
          <div className="backend-card" key={index}>
            <img src={course.img} alt={course.title} className="backend-card-img" />
            <h3>{course.title}</h3>
            <a href={course.link} target="_blank" rel="noopener noreferrer" className="backend-link">
              Take me there
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BackendResources;
