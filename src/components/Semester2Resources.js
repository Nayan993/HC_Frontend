// src/components/Semester2Resources.js
import React from 'react';
import './Semester1Resources.css'; // Reuse same CSS

const sem2Resources = [
  { title: 'Data Structures', link: 'https://youtube.com/playlist?list=PLDzeHZWIZsTryvtXdMr6rPh4IDexB5NIA&si=TWZIHDLHtO4XT9k_' },
  { title: 'Object Oriented Programming', link: 'https://youtube.com/playlist?list=PLduM7bkxBdOekXfkEqIBAivzG99V2LrAS&si=2Z6JI87DqO6h7dnf' },
  { title: 'XML Applications', link: 'https://youtu.be/knE8qfRj4A4?si=LvPe3_QSxdl3VZBM' },
  { title: 'Automata Theory', link: 'https://youtube.com/playlist?list=PLWOYfELdRyrBqrlohEwsBOgDfy0FTHlGz&si=P4819JDql0IZXvFg' },
  { title: 'Technical Writing', link: 'https://youtu.be/vT5pcc30Ffw?si=-6VTafj3dnWyZ3YO' },
];

const Semester2Resources = () => {
  return (
    <section className="sem1-section" id="sem2">
      <h2 className="sem1-heading">Semester 2 Resources</h2>
      <div className="sem1-cards-container">
        {sem2Resources.map((item, index) => (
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

export default Semester2Resources;
