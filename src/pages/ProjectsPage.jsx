import React from 'react';
import { Link } from 'react-router-dom';
import Projects from '../components/Projects';
import '../styles/Page.css';

function ProjectsPage() {
  return (
    <main className="page-container">
      <div className="page-content">
        <Projects standalone={true} />
      </div>
    </main>
  );
}

export default ProjectsPage;
