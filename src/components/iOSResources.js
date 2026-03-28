// src/components/iOSResources.js
import React from 'react';
import './iOSResources.css';
import swiftImg from '../assets/swift.webp';
import xcodeImg from '../assets/xcode.jpg';
import iosUIKitImg from '../assets/uikit.jpg';
import swiftuiImg from '../assets/swiftui.jpg';
// import coredataImg from '../assets/coredata.png';
// import mvvmImg from '../assets/iosmvvm.png';

const iosCourses = [
  {
    title: 'Swift Programming',
    img: swiftImg,
    link: 'https://youtu.be/8Xg7E9shq0U?si=d6V8DWpD86FAElS4',
  },
  {
    title: 'Xcode Basics',
    img: xcodeImg,
    link: 'https://youtu.be/8Xcq4yRQ0pU?si=zj0rhTzOw5rdCtU5',
  },
  {
    title: 'UIKit Essentials',
    img: iosUIKitImg,
    link: 'https://youtu.be/lkU5s5V1GTg?si=yR81tu23E7w8fFxu',
  },
  {
    title: 'SwiftUI Guide',
    img: swiftuiImg,
    link: 'https://youtu.be/b1oC7sLIgpI?si=J7AvEsNhmGrZUfUq',
  },
//   {
//     title: 'Core Data Tutorial',
//     img: coredataImg,
//     link: '#',
//   },
//   {
//     title: 'MVVM in iOS',
//     img: mvvmImg,
//     link: '#',
//   },
];

const IOSResources = () => {
  return (
    <section className="ios-section" id="#ios">
      <h2 className="ios-heading">iOS Resources</h2>
      <div className="ios-cards-container">
        {iosCourses.map((course, index) => (
          <div className="ios-card" key={index}>
            <img src={course.img} alt={course.title} className="ios-card-img" />
            <h3>{course.title}</h3>
            <a href={course.link} target="_blank" rel="noopener noreferrer" className="ios-link">
              Take me there
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default IOSResources;
