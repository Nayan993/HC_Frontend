// src/components/CPResources.js
import React from 'react';
import './CPResources.css';
import codeforcesImg from '../assets/codeforces.jpg';
import codechefImg from '../assets/codechef.png';
import atcoderImg from '../assets/atcoder.jpg';
import leetcodeImg from '../assets/leetcode.png';
import hackerrankImg from '../assets/hackerrank.png';

const cpResources = [
  {
    title: 'Codeforces Guide',
    img: codeforcesImg,
    link: 'https://codeforces.com/',
  },
  {
    title: 'CodeChef Mastery',
    img: codechefImg,
    link: 'https://www.codechef.com/',
  },
  {
    title: 'AtCoder Practice',
    img: atcoderImg,
    link: 'https://atcoder.jp/',
  },
  {
    title: 'LeetCode Challenges',
    img: leetcodeImg,
    link: 'https://leetcode.com/',
  },
  {
    title: 'HackerRank Preparation',
    img: hackerrankImg,
    link: 'https://www.hackerrank.com/',
  },

];

const CPResources = () => {
  return (
    <section className="cp-section" id="#cp">
      <h2 className="cp-heading">Competitive Programming Resources</h2>
      <div className="cp-cards-container">
        {cpResources.map((resource, index) => (
          <div className="cp-card" key={index}>
            <img src={resource.img} alt={resource.title} className="cp-card-img" />
            <h3>{resource.title}</h3>
            <a
              href={resource.link}
              target="_blank"
              rel="noopener noreferrer"
              className="cp-link"
            >
              Take me there
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CPResources;
