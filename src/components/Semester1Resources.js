// src/components/Semester1Resources.js
import React from 'react';
import './Semester1Resources.css';

const sem1Resources = [
  {
    title: 'Programming & Problem Solving',
    link: 'https://youtube.com/playlist?list=PLJ5C_6qdAvBFzL9su5J-FX8x80BMhkPy1&si=ti6mRmEzZdkuCJvd',
  },
  {
    title: 'Principles of IT Industries Management',
    link: 'https://youtube.com/playlist?list=PLLy_2iUCG87DH0iQSVWZ8iamVl5SaLlXQ&si=jmkPoNvajyi98zWu',
  },
  {
    title: 'Digital & Computer Organization',
    link: 'https://youtube.com/playlist?list=PLxCzCOWd7aiHMonh3G6QNKq53C6oNXGrX&si=wJddZcs59JY7GzIb',
  },
  {
    title: 'Foundation of Logic',
    link: 'https://youtube.com/playlist?list=PLU6SqdYcYsfJ27O0dvuMwafS3X8CecqUg&si=9hHC16KSKJXaxL0H',
  },
];

const Semester1Resources = () => {
  return (
    <section className="sem1-section" id="sem1">
      <h2 className="sem1-heading">Semester 1 Resources</h2>
      <div className="sem1-cards-container">
        {sem1Resources.map((item, index) => (
          <div className="sem1-card" key={index}>
            <h3 className="sem1-card-title">{item.title}</h3>
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="sem1-link"
            >
              Get me there
            </a>
          </div>
        ))}
        <div className="sem1-card">
          <h3 className="sem1-card-title">MCA Syllabus NIT Allahabad</h3>
          <a
            href="https://www.mnnit.ac.in/courses/mca.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="sem1-link"
            download
          >
            Download Syllabus
          </a>
        </div>
      </div>
    </section>
  );
};

export default Semester1Resources;
