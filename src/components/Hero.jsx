
import useScrollAnimation from "../hooks/useScrollAnimation";
import "./Hero.css";

function Hero() {
  const [ref, show] = useScrollAnimation();

  return (
    <section
      ref={ref}
      className={`hero animate ${show ? "show" : ""}`}
      id="home"
    >
      <h1 className="hero-title">
        Hello — I’m Pratik. <br />
        Pune, India  -  based <br />
        Software Engineer.
      </h1>

      <p className="hero-subtext">
        Entry-level Java Full Stack Developer with hands-on experience in building scalable web applications using Java,
        Spring Boot, Angular, and MySQL. Proficient in REST API development, JWT-based authentication, database
        design, and frontend development.
      </p>
    </section>
  );
}

export default Hero;
