import React from 'react';
import './FrontendResources.css';
import '../components/SecondaryDashboardNavbar'
import '../components/DashboardNavbar.css'
import htmlImg from '.././assets/html.png';
import cssImg from '.././assets/css.png';
import jsImg from '.././assets/js.png';
import reactImg from '.././assets/react.png';
import angularImg from '.././assets/angular.webp';
import nextImg from '.././assets/next.webp';

const frontendCourses = [
  {
    title: 'HTML Full Course',
    img: htmlImg,
    link: 'https://youtu.be/G3e-cpL7ofc?si=pgO92YadYVS30w27',
  },
  {
    title: 'CSS Full Course',
    img: cssImg,
    link: 'https://youtu.be/G3e-cpL7ofc?si=e4t5Lt1aqWTe2O5X',
  },
  {
    title: 'JavaScript Full Course',
    img: jsImg,
    link: 'https://youtu.be/EerdGm-ehJQ?si=ysr_bRqa-AnExCZE',
  },
  {
    title: 'React Full Course',
    img: reactImg,
    link: 'https://youtu.be/FxgM9k1rg0Q?si=raLpgdeXUWpkRYle',
  },
  {
    title: 'Next.js Full Course',
    img: nextImg,
    link: 'https://youtube.com/playlist?list=PLu0W_9lII9agtWvR_TZdb_r0dNI8-lDwG&si=sCdbeiuzjZNwOEXQ',
  },
  {
    title: 'Angular Full Course',
    img: angularImg,
    link: 'https://youtu.be/3qBXWUpoPHo?si=LkiMQx78ANUbPZ-a',
  },
];

const FrontendResources = () => {
  return (
    <section className="frontend-section" id="#frontend">
      <h2 className="frontend-heading">Frontend Resources</h2>
      <div className="frontend-cards-container">
        {frontendCourses.map((course, index) => (
          <div className="frontend-card" key={index}>
            <img src={course.img} alt={course.title} className="frontend-card-img" />
            <h3>{course.title}</h3>
            <a href={course.link} target="_blank" rel="noopener noreferrer" className="frontend-link">
              Take me there
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FrontendResources;
