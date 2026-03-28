// src/components/Semester4Resources.js
import React from 'react';
import './Semester1Resources.css'; // Reuse same styles

const sem4Resources = [
  { title: 'Computer Graphics', link: 'https://youtube.com/playlist?list=PLYwpaL_SFmcAtxMe7ahYC4ZYjQHun_b-T&si=6EYt34EuzWf1dBcP' },
  { title: 'Software Engineering', link: 'https://youtube.com/playlist?list=PLxCzCOWd7aiEed7SKZBnC6ypFDWYLRvB2&si=I9Lk_GidW3wj9qJw' },
  { title: 'Computer Network', link: 'https://youtube.com/playlist?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_&si=0t2ccvksvqmwSkes' },
  { title: 'Data Mining', link: 'https://youtube.com/playlist?list=PLxCzCOWd7aiHexyDzYgry0YZN29e7HdNB&si=cMYMndHl1Eq0iMny' },
];

const Semester4Resources = () => {
  return (
    <section className="sem1-section" id="sem4">
      <h2 className="sem1-heading">Semester 4 Resources</h2>
      <div className="sem1-cards-container">
        {sem4Resources.map((item, index) => (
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

export default Semester4Resources;
