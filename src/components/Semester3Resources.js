// src/components/Semester3Resources.js
import React from 'react';
import './Semester1Resources.css'; // Reuse existing CSS

const sem3Resources = [
  { title: 'Operating System', link: 'https://youtube.com/playlist?list=PLL8qj6F8dGlSR4SolVHM2W_XtXCQOmu1v&si=95uTkU-QWuApgvjb' },
  { title: 'Database Management System', link: 'https://youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y&si=YnLkftCgf2s1zAfr' },
  { title: 'Soft Computing', link: 'https://youtube.com/playlist?list=PLJ5C_6qdAvBFqAYS0P9INAogIMklG8E-9&si=M7qKbMxa9PshCOVt' },
  { title: 'Analysis of Algorithms', link: 'https://youtube.com/playlist?list=PLxCzCOWd7aiHcmS4i14bI0VrMbZTUvlTa&si=TcSpYO1-sSdjZfi6' },
  { title: 'Object Based Modeling', link: 'https://youtube.com/playlist?list=PLrt8bwOmGRknfT4c0dxZdUl-fDxeCyNcu&si=Tts9m9h8a0UAx6SF' },
];

const Semester3Resources = () => {
  return (
    <section className="sem1-section" id="sem3">
      <h2 className="sem1-heading">Semester 3 Resources</h2>
      <div className="sem1-cards-container">
        {sem3Resources.map((item, index) => (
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

export default Semester3Resources;
