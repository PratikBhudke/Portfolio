import React, { useEffect, useState } from 'react';
import './Footer.css';
import { FaGithub, FaLinkedin, FaFileAlt } from 'react-icons/fa';

function Footer() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check if dark mode is enabled
    const checkDarkMode = () => {
      const isDarkMode = document.body.classList.contains('dark');
      setIsDark(isDarkMode);
    };

    // Initial check
    checkDarkMode();

    // Listen for dark mode changes
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, []);

  return (
    <footer className={`footer ${isDark ? 'dark' : ''}`}>
      <div className="container">
        <h2 className="footer-heading">Let's work together.</h2>
        <div className="footer-content">
          <a 
            href="mailto:pratikbhudke4@gmail.com" 
            className="footer-email"
          >
            pratikbhudke4@gmail.com
          </a>
          <div className="footer-separator">•</div>
          <div className="footer-links">
            <a 
              href="/Pratik_Bhudke_Resume.pdf" 
              className="footer-link"
              target="_blank"
              rel="noopener noreferrer"
              title="View Resume"
            >
              <FaFileAlt className="footer-icon" />
              <span>Resume</span>
            </a>
            <div className="footer-separator">•</div>
            <a 
              href="https://linkedin.com/in/pratiksbhudke" 
              className="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="footer-icon" />
              <span>LinkedIn</span>
            </a>
            <div className="footer-separator">•</div>
            <a 
              href="https://github.com/PratikBhudke" 
              className="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="footer-icon" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;