import useScrollAnimation from "../hooks/useScrollAnimation";
import "./Projects.css";
import gamingGearImg from "../assets/gaming_gear.png";
import doMoreImg from "../assets/domore.png";
import zpmsImg from "../assets/zp_nagpur.png";

function Projects() {
  const [ref, show] = useScrollAnimation();

  const projects = [
    {
      title: "ZPMS",
      desc: "Zilla Parishad Management System with role-based access and reporting modules.",
      image: zpmsImg,
      link: "https://dashboard.zpnagpur.in/Homepage.php"
    },
    {
      title: "Gaming Gear Hub",
      desc: "E-commerce platform for gaming accessories with admin dashboard, authentication and payments.",
      image: gamingGearImg,
      link: "https://gaming-gear-hub-frontend.vercel.app/home/"
    },
    {
      title: "DoMore",
      desc: "Productivity platform with task tracking, money management and event planning.",
      image: doMoreImg,
      link: "https://domore-f.vercel.app/"
    },
    
  ];

  return (
    <section
      ref={ref}
      className={`projects animate ${show ? "show" : ""}`}
      id="projects"
    >
      <h2 className="projects-heading">Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="project-link"
            key={index}
          >
            <div className="project-item">
              <div className="project-image">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="project-img"
                />
                <div className="project-overlay">
                  <span>View Project</span>
                </div>
              </div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Projects;
