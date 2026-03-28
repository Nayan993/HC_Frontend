// src/components/AndroidResources.js
import React from 'react';
import './AndroidResources.css';
import kotlinImg from '../assets/kotlin.png';
import javaImg from '../assets/java.jpg';
import firebaseImg from '../assets/firebase.png';


const androidCourses = [
  {
    title: 'Kotlin for Android',
    img: kotlinImg,
    link: 'https://youtu.be/EExSSotojVI?si=4r1JPPP_LRtrlS9q',
  },
  {
    title: 'Java for Android',
    img: javaImg,
    link: 'https://youtu.be/grEKMHGYyns?si=Cujq99blIr-lu8Pr',
  },
  {
    title: 'Firebase Integration',
    img: firebaseImg,
    link: 'https://youtu.be/fgdpvwEWJ9M?si=KwrNiwijNhiusiwZ',
  },
];

const AndroidResources = () => {
  return (
    <section className="android-section" id="#android">
      <h2 className="android-heading">Android Resources</h2>
      <div className="android-cards-container">
        {androidCourses.map((course, index) => (
          <div className="android-card" key={index}>
            <img src={course.img} alt={course.title} className="android-card-img" />
            <h3>{course.title}</h3>
            <a href={course.link} target="_blank" rel="noopener noreferrer" className="android-link">
              Take me there
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AndroidResources;
