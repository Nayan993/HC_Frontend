import React, { useState, useEffect } from 'react';
import './HeroSection.css';
import bgLarge from '../assets/home_bg.jpg';
import bgSmall from '../assets/home_bg2.jpg';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const backgroundImage = isMobile ? bgSmall : bgLarge;

  return (
    <section
      className="hc-hero-section"
      style={{
        backgroundImage: `url(${backgroundImage})`
      }}
    >
      <div className="hc-hero-overlay">
        <div className="hc-hero-left">
          <h1 className="hc-hero-quote">
            “Together we grow, together we thrive.”
          </h1>
          <p className="hc-hero-subtext">
            From coding and CP prep to Core subjects —
            HC combines essential free resources in one place.
            <br />
            No more searching across platforms.
            <br />
            Just log in to learn, grow, and compete.
          </p>
        </div>
        {/* <div className="hc-hero-right">
          <p className="hc-hero-made-with">
            ~ Made with love ❤️
          </p>
        </div> */}
      </div>
    </section>
  );
};

export default HeroSection;
