// src/components/Semester5Resources.js
import React from 'react';
import './Semester1Resources.css'; // Reuse same styling

const sem5Resources = [
  { title: 'Multimedia Technology', link: '#' },
  { title: 'E-Commerce', link: 'https://youtube.com/playlist?list=PLV8vIYTIdSnbh5dOzzOGYABSZLdguEbUG&si=XCMh7AI1boVEGkbQ' },
  { title: 'Professional Ethics', link: '#' },
  { title: 'Software Project Management', link: 'https://youtube.com/playlist?list=PLbRMhDVUMngc6PKT-mKpwtVRRALquCIVI&si=saotbRulJtdnzlWi' },
];

const Semester5Resources = () => {
  return (
    <section className="sem1-section" id="sem5">
      <h2 className="sem1-heading">Semester 5 Resources</h2>
      <div className="sem1-cards-container">
        {sem5Resources.map((item, index) => (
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

export default Semester5Resources;
