import React from 'react';
import './McaResources.css';
import { useNavigate } from 'react-router-dom';

const semesters = [
  { title: 'Semester 1', subtitle: 'Explore foundational subjects and notes', link: '/mca/sem1' },
  { title: 'Semester 2', subtitle: 'Access resources to build your basics', link: '/mca/sem2' },
  { title: 'Semester 3', subtitle: 'Intermediate-level materials and practice', link: '/mca/sem3' },
  { title: 'Semester 4', subtitle: 'Deepen your understanding with core subjects', link: '/mca/sem4' },
  { title: 'Semester 5', subtitle: 'Project resources and elective materials', link: '/mca/sem5' },
];

const McaResources = () => {
  const navigate = useNavigate();

  return (
    <section className="mca-section"id="mca">
      <h2 className="mca-heading">MCA Resources</h2>
      <p className="mca-subtext">Curated academic content semester-wise</p>

      <div className="mca-semester-grid" >
        {semesters.map((sem, index) => (
          <div
            key={index}
            className="mca-semester-card"
            onClick={() => navigate(sem.link)}
          >
            <h3 className="mca-semester-title">{sem.title}</h3>
            <p className="mca-semester-subtitle">{sem.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default McaResources;
