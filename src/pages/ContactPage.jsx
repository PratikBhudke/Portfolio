import React from 'react';
import { Link } from 'react-router-dom';
import Contact from '../components/Contact';
import '../styles/Page.css';

function ContactPage() {
  return (
    <main className="page-container">
      <div className="page-content">
        <Contact standalone={true} />
      </div>
    </main>
  );
}

export default ContactPage;
