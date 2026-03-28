import React from 'react';
import './DeveloperSection.css';
import myImage from '../assets/nayan.jpg'; // adjust path as needed
import { FaGithub, FaInstagram, FaTwitter, FaEnvelope } from 'react-icons/fa';


const DeveloperSection = () => {
  return (
    <section className="developer-section" id="developer-section1">
      <h2 className="developer-heading">Meet the Developer</h2>
      <p className="developer-subtitle">The mind behind this platform</p>

      <div className="developer-card">
        <div className="developer-image">
          <img src={myImage} alt="Nayan Mishra" />
        </div>

        <div className="developer-content">
          <h3>Nayan Mishra</h3>
          <p className="dev-edu">MCA - NIT Allahabad</p>
          <p className="dev-about">
            I'm a MCA student with a strong passion for web development and problem-solving. As I prepare to join MNNIT, I wanted to build something meaningful for my peers — something that combines learning, motivation, and healthy competition.

            This platform is built to centralize free resources for Data Structures, Competitive Programming, and core Computer Science subjects. Designed for students, by a student, it offers login-based features where batchmates can track their LeetCode progress and compete on a live leaderboard. The goal is to foster a collaborative yet competitive learning environment where everyone grows together.
          </p>

          <div className="developer-links">
            <a href="https://github.com/Nayan993"><FaGithub /></a>
            <a href="mailto:nayancoder12@gmail.com"><FaEnvelope /></a>
            <a href="https://www.instagram.com/diva.s__/?hl=en"><FaInstagram /></a>
            <a href="https://x.com/NayanMishr81201"><FaTwitter /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperSection;
