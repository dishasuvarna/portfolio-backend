import React, { useState } from 'react';
import './App.css';
import { FaLinkedinIn, FaGithub, FaCode, FaEnvelope } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import SkillsSection from './components/Skills'; // Here is the link to your new skills component

// Strict heading configuration to guarantee absolute 1.6rem sizing symmetry
const exactHeadingStyle = {
  textAlign: 'center',
  fontSize: '1.6rem',
  fontWeight: '700',
  textTransform: 'none',
  letterSpacing: 'normal',
  margin: '0 auto 50px auto',
  padding: '0',
  lineHeight: '1.2'
};

const Project = ({ title, problem, tech, reverse }) => (
  <div className={`project-card ${reverse ? 'reverse' : ''}`} style={{ display: 'flex', gap: '40px', alignItems: 'center', marginBottom: '80px' }}>
    <div className="img-placeholder" style={{ flex: 1, height: '300px', background: '#e2e8f0', borderRadius: '20px' }}></div>
    <div style={{ flex: 1 }}>
      <h3>{title}</h3>
      <p><strong>Problem:</strong> {problem}</p>
      <p><strong>Tech:</strong> {tech}</p>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button className="btn">GitHub</button>
        <button className="btn">Live Demo</button>
      </div>
    </div>
  </div>
);

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className="container">
      <nav
        style={{
          position: 'sticky',
          top: 0,
          padding: '20px 50px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 1000,
          background: 'var(--bg)'
        }}
      >
        <span style={{ fontSize: '1.2rem', fontWeight: '700' }}>
          DISHA G
        </span>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <button onClick={toggleTheme} className="btn">
          Toggle Mode
        </button>
      </nav>

      <section id="about" className="fade-in about-section">
        {/* Applied unified styling layout directly */}
        <h2 style={exactHeadingStyle}>About Me!</h2>
        <div className="profile-circle"></div>
        <h1 className="about-name">Disha G</h1>

        <a 
          href="/DishaG.pdf" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn resume-btn"
        >
          Resume
        </a>

        <p className="about-text">
          Hello, I am Disha G, a Computer Science Engineering student passionate about technology and problem solving. I aspire to build a strong career in backend development and software engineering. I am interested in exploring new technologies, improving my coding skills, and staying updated with the latest industry trends. 
        </p>
      </section>

      {/* The text section has been completely replaced with your interactive image layout component */}
      <SkillsSection />

      <section id="projects" style={{ padding: '80px 20px', maxWidth: '1100px', margin: 'auto' }}>
        {/* Enforced unified style block rules */}
        <h2 style={exactHeadingStyle}>My Projects!</h2>
        
        <div className="project-card-custom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '50px' }}>
          <div style={{ flex: 1, height: '260px', background: '#e2e8f0', borderRadius: '18px' }}></div>

          {/* RIGHT CONTENT */}
          <div style={{ flex: 1 }}>
            <h3 style={{ marginBottom: '18px' }}>
              Smart Emergency QR System
            </h3>

            <p style={{ marginBottom: '16px' }}>
              <strong>Problem: </strong> 
              Emergency responders often cannot access a patient's vital medical history when they are unconscious. This system bridges that gap by using a QR scan to provide instant, secure access to essential health information during critical situations.
            </p>

            <p style={{ marginBottom: '14px' }}>
              <strong>Tech:</strong> Django, Django REST Framework, MySQL, HTML, CSS, JavaScript
            </p>

            <div style={{ display: 'flex', gap: '12px', marginTop: '22px' }}>
              {/* GitHub Link */}
              <a 
                href="https://github.com/dishasuvarna/django-myproject" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn"
              >
                GitHub
              </a>

              {/* Live Demo Link */}
              <a 
                href="https://YOUR_LIVE_SITE_URL" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn"
              >
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" style={{ padding: '80px 20px', maxWidth: '1000px', margin: 'auto' }}>
        <div className="contact-heading" style={{ textAlign: 'center' }}>
          {/* Enforced unified style block rules */}
          <h2 style={exactHeadingStyle}>Contact Me!</h2>
          <p style={{ fontWeight: '500', marginTop: '-35px', marginBottom: '50px' }}>Made With 💙 by Disha G</p>
        </div>
        
        <div className="contact-grid">
          {/* LEFT SIDE: Contact Form */}
          <form className="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
            <div className="name-email-row">
              <div className="form-group">
                <label>Name:</label>
                <input type="text" name="name" placeholder="Your name" className="form-input small-input" required />
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input type="email" name="email" placeholder="yourname@domain.com" className="form-input small-input" required />
              </div>
            </div>

            <div className="form-group">
              <label>Message:</label>
              <textarea name="message" placeholder="Your message" className="form-input message-input" rows="1" required></textarea>
            </div>
            
            <div style={{ marginTop: '20px' }}>
               <button type="submit" className="form-submit-btn">Submit</button>
            </div>
          </form>

          {/* RIGHT SIDE: Social Media Icons */}
          <div className="social-container">
            <h3>Social Media!</h3>
            <div className="social-links-row">
              <a href="https://www.linkedin.com/in/disha-g/" target="_blank" rel="noopener noreferrer" className="social-btn linkedin">
                <FaLinkedinIn />
              </a>
              <a href="https://x.com/DISHAG_13" target="_blank" rel="noopener noreferrer" className="social-btn twitter">
                <FaXTwitter />
              </a>
              <a href="https://github.com/dishasuvarna" target="_blank" rel="noopener noreferrer" className="social-btn github">
                <FaGithub />
              </a>
              <a href="https://codolio.com/profile/Student_Disha" target="_blank" rel="noopener noreferrer" className="social-btn codolio">
                <FaCode />
              </a>
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=dishagsuvarna@gmail.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-btn msg"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;