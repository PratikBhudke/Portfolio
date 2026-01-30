import React, { useState, useEffect } from 'react';
import { FaArrowDown } from 'react-icons/fa';
import './ScrollDown.css';

const ScrollDown = () => {
  const [isAtTop, setIsAtTop] = useState(true);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    // Check if we're at the top of the page
    setIsAtTop(window.scrollY < 100);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button 
      className={`scroll-down-btn ${isAtTop ? '' : 'scrolled'}`} 
      onClick={scrollToProjects}
      aria-label="Scroll to projects"
    >
      <FaArrowDown className="arrow-icon" />
    </button>
  );
};

export default ScrollDown;
