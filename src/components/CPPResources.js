// src/components/CPPResources.js
import React from 'react';
import './CPPResources.css';
import apnaImg from '../assets/apanc++.jpg';
import freecodecampImg from '../assets/c++.jpg';
import harryImg from '../assets/c++harry.jpg';
import mycodeschoolImg from '../assets/c++chai.jpg';

const cppResources = [
  {
    title: 'Apna College C++ Course',
    img: apnaImg,
    link: 'https://www.youtube.com/playlist?list=PLfqMhTWNBTe0b2nM6JHVCnAkhQRGiZMSJ',
  },
  {
    title: 'FreeCodeCamp C++ Course',
    img: freecodecampImg,
    link: 'https://www.youtube.com/watch?v=vLnPwxZdW4Y',
  },
  {
    title: 'CodeWithHarry C++ Course',
    img: harryImg,
    link: 'https://youtube.com/playlist?list=PLu0W_9lII9agpFUAlPFe_VNSlXW5uE0YL&si=rXCvsq227FZGWOK2',
  },
  {
    title: 'Chai aur Code C++ ',
    img: mycodeschoolImg,
    link: 'https://youtube.com/playlist?list=PLu71SKxNbfoCPfgKZS8UE0MDuwiKvL8zi&si=VqEKGJelMEC7eJQf',
  },
];

const CPPResources = () => {
  return (
    <section className="cpp-section" id="#cpp">
      <h2 className="cpp-heading">C++ Resources</h2>
      <div className="cpp-cards-container">
        {cppResources.map((resource, index) => (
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

export default CPPResources;
