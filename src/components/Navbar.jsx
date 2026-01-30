import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter, FaSun, FaMoon, FaFileAlt } from "react-icons/fa";
import "./Navbar.css";

function Navbar({ onContactClick }) {
  const [darkMode, setDarkMode] = useState(() => {
    // Check for saved preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  const handleScroll = useCallback(() => {
    const isScrolled = window.scrollY > 10;
    if (isScrolled !== scrolled) {
      setScrolled(isScrolled);
    }
  }, [scrolled]);

  // Set initial theme and add scroll listener
  useEffect(() => {
    // Apply theme class
    if (darkMode) {
      document.body.classList.add('dark');
      document.body.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.add('light');
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Clean up
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [darkMode, handleScroll]);

  const toggleTheme = () => {
    setDarkMode(prevMode => !prevMode);
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    onContactClick();
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${darkMode ? 'dark' : 'light'}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
          PRATIK BHUDKE
        </Link>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>HOME</Link>
          <Link to="/projects" onClick={() => setMenuOpen(false)}>PROJECTS</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>ABOUT</Link>
          <a href="#contact" onClick={handleContactClick}>CONTACT</a>
        </div>

        <div className="nav-social">
          <a href="https://github.com/PratikBhudke" target="_blank" rel="noopener noreferrer">
            <FaGithub className="social-icon" />
          </a>
          <a href="https://linkedin.com/in/pratiksbhudke" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="social-icon" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FaTwitter className="social-icon" />
          </a>
          <a 
            href="/Pratik_Bhudke_Resume.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
            className="resume-link"
            title="View Resume"
          >
            <FaFileAlt className="social-icon" />
          </a>
          <button className="theme-btn" onClick={toggleTheme}>
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        <button 
          className={`hamburger ${menuOpen ? "open" : ""}`} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;