import React, { useState, useEffect } from 'react';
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

  // Syncing theme toggle cleanly with HTML data attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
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

        {/* Dynamic Monochromatic Sun/Moon Toggle Icon Button */}
        <button 
          onClick={toggleTheme} 
          className="theme-toggle-btn"
          aria-label="Toggle theme"
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px'
          }}
        >
          {theme === 'light' ? (
            /* Pure Black Sun Icon for Light Background */
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.22" x2="5.64" y2="17.78"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
          ) : (
            /* Pure White Moon Icon for Dark Background */
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          )}
        </button>
      </nav>

      <section id="about" className="fade-in about-section">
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

      <SkillsSection />

       <section id="projects" className="projects-section">
  {/* Assuming exactHeadingStyle is defined in your JS. If you want this in CSS too, let me know! */}
  <h2 style={exactHeadingStyle}>My Projects!</h2>
  
  <div className="project-card-custom">
    {/* Title (Right Side, Top) */}
    <div className="project-title-wrapper">
      <h3 className="project-custom-title">
        Smart Emergency QR System
      </h3>
    </div>

    {/* Left Card - Stretches to match ONLY the text height (Row 2) */}
    {/* <div className="project-image-left"></div> */}
<img 
  src={require('./assets/qr-project-collage.jpeg')} 
  alt="Smart Emergency QR System - patient QR scan and doctor dashboard with AI-summarized medical history"
  className="project-image-left"
/>

    {/* Text Content (Right Side, Middle) */}
    <div className="project-text-wrapper">
      <p className="project-problem-desc">
        <strong>Problem: </strong> 
        Emergency responders often can't access a patient's vital medical history when they're unconscious, and doctors lack a fast way to digitize and organize a patient's past records. This system solves both: a QR scan (with a backup unique patient code as an alternative access method) gives responders instant, secure access to critical health data during emergencies, while on the doctor's side, medical documents can be uploaded and automatically processed using OCR (PyTesseract) and summarized with a locally integrated AI model (Ollama) — building a structured, searchable medical history over time. When a QR scan happens, an SMS alert is also sent via Twilio to the patient's emergency contacts.
      </p>

      <p className="project-tech-desc">
        <strong>Tech:</strong> Django, Django REST Framework, MySQL, HTML, CSS, JavaScript, Ollama (AI summarization), PyTesseract (OCR), Twilio (SMS alerts)
      </p>
    </div>

    {/* Buttons (Right Side, Bottom) */}
    <div className="project-button-group">
      <a 
        href="https://github.com/dishasuvarna/django-myproject" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="btn"
      >
        GitHub
      </a>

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
</section>
      <section id="contact" style={{ padding: '80px 20px', maxWidth: '1000px', margin: 'auto' }}>
        <div className="contact-heading" style={{ textAlign: 'center' }}>
          <h2 style={exactHeadingStyle}>Contact Me!</h2>
          <p style={{ fontWeight: '500', marginTop: '-35px', marginBottom: '50px' }}>Made With 💙 by Disha G</p>
        </div>
        
        <div className="contact-grid">
          {/* LEFT SIDE: Contact Form */}
          <form className="contact-form" action="https://formspree.io/f/xpqngbbp" method="POST">
            <div className="name-email-row">
              <div className="form-group">
                <label htmlFor="name">Name:</label>
                <input type="text" id="name" name="name" placeholder="Your name" className="form-input small-input" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" placeholder="yourname@domain.com" className="form-input small-input" required />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message:</label>
              <textarea id="message" name="message" placeholder="Your message" className="form-input message-input" rows="5" required></textarea>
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
                href="https://mail.google.com/mail/?view=cm&fs=1&to=yourname@gmail.com" 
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