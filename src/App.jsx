import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
// import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import ContactPage from "./pages/ContactPage";
import Footer from "./components/Footer";
function App() {
  const navigate = useNavigate();
  
  const handleContactClick = () => {
    navigate('/contact');
    window.scrollTo(0, 0);
  };
  return (
    <div className="app">
      <Navbar onContactClick={handleContactClick} />
      <Routes>
        <Route path="/" element={
          <>
            <main className="container">
              <Hero />
              {/* <Projects /> */}
              <TechStack />
            </main>
            <Footer />
          </>
        } />
        <Route path="/about" element={
          <>
            <AboutPage />
            <Footer />
          </>
        } />
        <Route path="/projects" element={
          <>
            <ProjectsPage />
            <Footer />
          </>
        } />
        <Route path="/contact" element={
          <>
            <ContactPage />
            <Footer />
          </>
        } />
      </Routes>
    </div>
  );
}

export default App;