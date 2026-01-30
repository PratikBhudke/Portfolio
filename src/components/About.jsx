import "./About.css";
import useScrollAnimation from "../hooks/useScrollAnimation";
import ProfileImage from "../assets/Pb_image1.png";

function About() {
  const [ref, show] = useScrollAnimation();

  const skills = [
    { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'Python', 'Django', 'REST APIs', 'GraphQL'] },
    { category: 'Database', items: ['MongoDB', 'PostgreSQL', 'Firebase'] },
    { category: 'DevOps & Tools', items: ['Docker', 'Git', 'AWS', 'CI/CD', 'Jest', 'Webpack'] }
  ];

  return (
    <section ref={ref} className={`about animate ${show ? "show" : ""}`} id="about">
      <div className="about-container">
        <div className="about-header">
          <h2 className="section-title">About Me</h2>
          <div className="about-header-content">
            <p className="about-intro">
              I'm a passionate Software Engineer with expertise in building modern web applications. 
              With a strong foundation in both frontend and backend development, I create efficient, 
              scalable, and user-friendly solutions.
            </p>
            <div className="profile-image-container">
              <img src={ProfileImage} alt="Pratik Bhudke - Professional" className="profile-image" />
            </div>
          </div>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>My Journey</h3>
            <p>
              I've been developing software for over a year, working on various projects 
              ranging from small business websites to complex enterprise applications. My 
              journey in tech started with a curiosity about how things work, which led me 
              to pursue a degree in Information Technology.
            </p>
            
            <h3>What I Do</h3>
            <p>
              I specialize in building responsive, performant web applications using modern 
              technologies. I'm passionate about clean code, good architecture, and creating 
              intuitive user experiences.
            </p>

            <div className="experience-section">
              <h3>Experience</h3>
              <div className="experience-item">
                <h4>Trainee Software Engineer at SETTribe IT Solutions</h4>
                <span className="experience-period">2025 - Present</span>
                <p>
                  Leading frontend development, implementing new features, and optimizing 
                  application performance for better user experience.
                </p>
              </div>
              {/* <div className="experience-item">
                <h4>Software Developer at WebSolutions</h4>
                <span className="experience-period">2020 - 2022</span>
                <p>
                  Developed and maintained web applications, collaborated with cross-functional 
                  teams, and contributed to architectural decisions.
                </p>
              </div> */}
            </div>

            <div className="education-section">
              <h3>Education</h3>
              <div className="education-item">
                <h4>B.E in Information Technology</h4>
                <span className="education-period">2020 - 2024</span>
                <p>Sipna College of Engineering and Technology, Amravati</p>
              </div>
            </div>
          </div>

          <div className="skills-section">
            <h3>Skills & Technologies</h3>
            <div className="skills-grid">
              {skills.map((category, index) => (
                <div key={index} className="skill-category">
                  <h4>{category.category}</h4>
                  <div className="skill-tags">
                    {category.items.map((skill, i) => (
                      <span key={i} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
