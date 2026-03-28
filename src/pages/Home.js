// Home.js
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import DeveloperSection from '../components/DeveloperSection';
import Footer from '../components/Footer';

import Signup from '../components/Signup';
import Login from '../components/Login';
import '../components/Signup.css';
import '../components/Login.css';

export default function Home() {
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <Navbar
        onSignupClick={() => setShowSignup(true)}
        onLoginClick={() => setShowLogin(true)}
      />
      <HeroSection />
      <Services />
      <Testimonials />
      <DeveloperSection />
      <Footer
        onLoginClick={() => setShowLogin(true)}
        onSignupClick={() => setShowSignup(true)}
      />

      {showSignup && <Signup onClose={() => setShowSignup(false)} />}
      {showLogin && <Login onClose={() => setShowLogin(false)} />}
    </>
  );
}
