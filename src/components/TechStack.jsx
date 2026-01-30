import React, { useEffect, useRef } from 'react';
import "./TechStack.css";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const techIcons = [
  { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Angular', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
  { name: 'Spring Boot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'Salesforce', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/salesforce/salesforce-original.svg' },
  { name: 'Postman', icon: 'https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg' },
  { name: 'Eclipse', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eclipse/eclipse-original.svg' },
  { name: 'MySQL Workbench', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
];

const TechStack = () => {
  const techStackRef = useRef(null);
  const logoCarouselRef = useRef(null);
  const logoTrackRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    // Initialize animations when component mounts
    const logoItems = document.querySelectorAll('.logo-item');
    
    // Animate logos on scroll
    gsap.from(logoItems, {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.tech-stack',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });

    // Infinite scroll animation
    if (logoTrackRef.current) {
      const track = logoTrackRef.current;
      const trackWidth = track.scrollWidth / 2;
      
      // Kill any existing animations to prevent memory leaks
      if (animationRef.current) {
        animationRef.current.kill();
      }
      
      // Create new animation
      animationRef.current = gsap.to(track, {
        x: -trackWidth,
        duration: 30,
        ease: 'none',
        repeat: -1,
        onRepeat: () => {
          // Reset position to prevent visual glitches
          gsap.set(track, { x: 0 });
        }
      });
    }

    // Cleanup function
    return () => {
      if (animationRef.current) {
        animationRef.current.kill();
      }
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section id="tech-stack" className="tech-stack" ref={techStackRef}>
      <div className="container">
        <div className="techstack-header">
          <h2 className="section-title">Tech Stack</h2>
        </div>
        <div className="logo-carousel" ref={logoCarouselRef}>
          <div className="logo-track" ref={logoTrackRef}>
            {[...techIcons, ...techIcons].map((tech, index) => (
              <div className="logo-item" key={`${tech.name}-${index}`} style={{ opacity: 1 }}>
                <img 
                  src={tech.icon} 
                  alt={tech.name} 
                  title={tech.name}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
