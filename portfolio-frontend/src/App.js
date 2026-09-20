import screenshot2 from './assets/screenshots/emergency-alert.jpeg';
import screenshot3 from './assets/screenshots/live.jpeg';
import screenshot4 from './assets/screenshots/doctor-dashboard.jpeg';
import screenshot5 from './assets/screenshots/report-summary1.jpeg';
import screenshot6 from './assets/screenshots/report-summary2.jpeg';
import screenshot7 from './assets/screenshots/report-summary3.jpeg';
import screenshot8 from './assets/screenshots/add-prescription.jpeg';
import project1Image from './assets/project-2-cover.jpeg';
import project2Image from './assets/project-3-cover.jpeg';

import profilePhoto from './assets/profile-photo.jpeg';
import './App.css';
import { FaLinkedinIn, FaGithub, FaCode, FaEnvelope } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import SkillsSection from './components/Skills'; // Here is the link to your new skills component

import React, { useState, useEffect, useRef } from 'react';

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

const ArchitectureDiagram = () => (
  <svg viewBox="0 0 800 340" style={{ width: '100%', height: 'auto' }}>
    <defs>
      <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
        <path d="M0,0 L8,4 L0,8 Z" fill="var(--accent, #6366f1)" />
      </marker>
    </defs>

    {/* Client box */}
    <rect x="300" y="20" width="200" height="50" rx="10" fill="var(--card-bg, #fff)" stroke="var(--border-color, #e2e2ea)" />
    <text x="400" y="50" textAnchor="middle" fill="var(--text, #1a1a2e)" fontSize="14" fontWeight="600">Browser / Client</text>

    <line x1="400" y1="70" x2="400" y2="105" stroke="var(--accent, #6366f1)" strokeWidth="2" markerEnd="url(#arrowhead)" />

    {/* Django box */}
    <rect x="280" y="110" width="240" height="55" rx="10" fill="var(--card-bg, #fff)" stroke="var(--accent, #6366f1)" strokeWidth="1.5" />
    <text x="400" y="133" textAnchor="middle" fill="var(--text, #1a1a2e)" fontSize="14" fontWeight="600">Django + DRF</text>
    <text x="400" y="150" textAnchor="middle" fill="var(--text-secondary, #52525f)" fontSize="11">Core application logic</text>

    {/* Connectors down to 4 services */}
    {[110, 300, 490, 680].map((x, i) => (
      <line key={i} x1="400" y1="165" x2={x + 85} y2="215" stroke="var(--border-color, #cfcfd8)" strokeWidth="1.5" markerEnd="url(#arrowhead)" />
    ))}

    {/* Service boxes */}
    {[
      { x: 20, label: "MySQL", sub: "Data storage" },
      { x: 210, label: "Ollama", sub: "Local AI summarization" },
      { x: 400, label: "Twilio", sub: "OTP + SMS alerts" },
      { x: 590, label: "OpenStreetMap", sub: "Reverse geocoding" },
    ].map((s, i) => (
      <g key={i}>
        <rect x={s.x} y="220" width="170" height="65" rx="10" fill="var(--card-bg, #fff)" stroke="var(--border-color, #e2e2ea)" />
        <text x={s.x + 85} y="248" textAnchor="middle" fill="var(--text, #1a1a2e)" fontSize="13" fontWeight="600">{s.label}</text>
        <text x={s.x + 85} y="266" textAnchor="middle" fill="var(--text-secondary, #52525f)" fontSize="10.5">{s.sub}</text>
      </g>
    ))}
  </svg>
);

const projects = [
  {
  title: "ResQScan – Smart Emergency Medical Access System",
  image: project1Image,
  shortDesc: "Fast, secure access to critical medical information via QR-code emergency profiles and AI-assisted doctor tooling.",
  fullDesc: "In real emergencies, critical time is often lost because responders don't know a patient's blood group, allergies, or emergency contact, and medical history isn't accessible without the patient being conscious. ResQScan solves this with a single QR scan, automated document understanding, and one-tap emergency notifications — giving responders instant access to critical health data while helping doctors review patient history faster through OCR text extraction and locally-hosted AI summarization, without ever replacing clinical judgment.",
  tags: ["Django", "DRF", "MySQL", "Ollama", "Tesseract OCR", "Twilio", "AES-256"],
  github: "https://github.com/dishasuvarna/django-myproject",
  demo: "https://YOUR_LIVE_SITE_URL",
  demoPage: true,

  featureGroups: [
    {
      heading: "For Emergency Responders",
      items: [
        "Instant QR-based access — no login required",
        "One-tap SMS alert with live Google Maps location link",
        "Voice-to-text incident note via the Web Speech API",
        "Backup emergency code with OTP verification",
      ],
    },
    {
      heading: "For Doctors",
      items: [
        "Secure patient search and record dashboard",
        "Prescription management with auto-expiry tracking",
        "OCR text extraction from PDFs and images (PyMuPDF + Tesseract)",
        "AI-generated report summaries via a locally-hosted LLM (Ollama)",
        "Full audit log of every record change, per doctor",
      ],
    },
    {
      heading: "Security & Privacy",
      items: [
        "AES-256 encryption for all stored medical text",
        "PII auto-redaction in debug/error logs",
        "Local-first AI — medical text never leaves the server",
        "Role-based access separating doctor and patient permissions",
      ],
    },
  ],

  howItWorks: [
    "A responder finds the patient's QR code and scans it — no app or login needed",
    "The page loads showing blood group, allergies, and emergency contact",
    "The responder's location is requested via a clear, time-limited permission flow",
    "The responder can add a short voice or text note describing the situation",
    "Tapping \"Send Emergency Alert\" sends an SMS with the patient's info, location, and note to both the patient and their emergency contact",
  ],

  techStack: [
    { label: "Backend", value: "Django, Django REST Framework" },
    { label: "Database", value: "MySQL" },
    { label: "AI / LLM", value: "Ollama (local inference, no external API)" },
    { label: "OCR", value: "PyMuPDF (PDF), Tesseract + OpenCV (images)" },
    { label: "SMS", value: "Twilio (OTP + emergency alerts)" },
    { label: "Geolocation", value: "Browser Geolocation API + OpenStreetMap reverse geocoding" },
    { label: "Deployment", value: "Railway" },
  ],



  designDecisions: [
    "AI summaries are doctor-only — patients never see them, preventing self-diagnosis without professional consultation",
    "AI summaries are always shown next to the original document, labeled as AI-generated and requiring verification",
    "The AI prompt is constrained to only summarize stated text — no inferred diagnoses or invented treatment advice",
    "A labeled Findings/Treatment/Advice summary format was tested and deliberately reverted to plain-paragraph summaries, after noticing labeled fields made the AI sound like it was issuing clinical directives",
    "SMS sending can be toggled off per environment, protecting a limited free-tier Twilio account from being drained by public, unauthenticated scans",
    "Medical records use soft-delete rather than hard deletion, reflecting real clinical and compliance expectations",
  ],

  screenshots: [
  { src: screenshot2, caption: "Emergency alert flow" },
  { src: screenshot3, caption: "Live location" },
  { src: screenshot4, caption: "Doctor dashboard — patient search" },
  { src: screenshot8, caption: "Add prescription form with expiry field" },
  { src: screenshot5, caption: "Report upload with AI-generated summary" },
  { src: screenshot6, caption: "Extracted text before summarization" },
  { src: screenshot7, caption: "Final AI summary displayed on report card" },
],
},


  {
  title: "QueueDrop",
  image: project2Image,
  shortDesc: "A campus print-shop ordering platform where students upload documents or order verified lecturer handouts, pay online, and collect prints using a pickup PIN.",
  fullDesc: "College print shops rely on manual queues and in-person handling of both personal documents and lecturer handouts, making it slow and error-prone for students and professors alike. QueueDrop solves this end-to-end: students can upload their own PDFs or browse shop-verified lecturer handouts by course or lecturer, choose copies, color mode, and single- or double-sided printing, then pay securely online via Razorpay before receiving a pickup PIN and email once their order is ready. Professors submit and edit handouts directly through a dedicated login until the shop verifies and activates them, after which submissions lock to prevent pricing or content changes mid-order. The shop manages everything from a single dashboard — orders are automatically batched by handout title, large batches split into manageable print runs, and print-ready PDFs are generated on demand, stamped with the order number and pickup PIN, without ever being stored locally.",
  keyFeatures: [
    "Dual upload flow — students order personal PDF uploads or shop-verified lecturer handouts",
    "Server-verified payments — Razorpay checkout confirmed via signature-verified webhooks, with a reconciliation job as backup",
    "Automated fulfillment — handout orders auto-batch by title, large batches split into manageable print runs",
    "Background processing — Celery and Redis handle PDF validation, payment reconciliation, storage cleanup, and notifications",
  ],
  tags: ["Django", "Celery", "PostgreSQL", "Razorpay", "Redis", "Supabase"],
  github: "https://github.com/dishasuvarna/campusprint",
  demo: "https://smart-print-queue.onrender.com",
},
];

const ProjectDemoPage = ({ project, onBack }) => (
  <div className="demo-page">
    <button className="demo-back-btn" onClick={onBack}>← Back</button>

    <div className="demo-page-header">
      <h1>{project.title}</h1>
      <p className="demo-page-subtitle">{project.shortDesc}</p>
    </div>

    <img src={project.image} alt={project.title} className="demo-page-image" />

    <div className="demo-page-tags">
      {project.tags.map((tag, i) => (
        <span className="tag" key={i}>{tag}</span>
      ))}
    </div>

    {/* <section className="demo-page-section">
      <h3>The Problem</h3>
      <p>{project.fullDesc}</p>
    </section> */}

    <section className="demo-page-section">
  <h3>Architecture</h3>
  <ArchitectureDiagram />
</section>

    {project.featureGroups && (
      <section className="demo-page-section">
        <h3>Key Features</h3>
        <div className="feature-groups-grid">
          {project.featureGroups.map((group, i) => (
            <div className="feature-group" key={i}>
              <h4>{group.heading}</h4>
              <ul>
                {group.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    )}

    {project.howItWorks && (
      <section className="demo-page-section">
        <h3>How It Works</h3>
        <ol>
          {project.howItWorks.map((step, i) => <li key={i}>{step}</li>)}
        </ol>
      </section>
    )}

    {project.techStack && (
      <section className="demo-page-section">
        <h3>Tech Stack</h3>
        <div className="tech-stack-list">
          {project.techStack.map((row, i) => (
            <div className="tech-stack-row" key={i}>
              <span className="tech-stack-label">{row.label}</span>
              <span className="tech-stack-value">{row.value}</span>
            </div>
          ))}
        </div>
      </section>
    )}

    {project.designDecisions && (
      <section className="demo-page-section">
        <h3>Design Decisions</h3>
        <ul>
          {project.designDecisions.map((d, i) => <li key={i}>{d}</li>)}
        </ul>
      </section>
    )}

    {project.screenshots && project.screenshots.length > 0 && (
      <section className="demo-page-section">
        <h3>Screenshots</h3>
        <div className="screenshot-gallery">
          {project.screenshots.map((shot, i) => (
            <figure className="screenshot-item" key={i}>
  <div className="screenshot-item-frame">
    <img src={shot.src} alt={shot.caption} />
  </div>
  <figcaption>{shot.caption}</figcaption>
</figure>
          ))}
        </div>
      </section>
    )}

    <div className="demo-page-buttons">
  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
    View Code
  </a>
</div>
  </div>
);


function IntroAnimation({ onComplete }) {
  const [typedText, setTypedText] = useState('');
  const [isExiting, setIsExiting] = useState(false);
  const fullText = 'DISHA G';
  const textRef = useRef(null);

  useEffect(() => {
  let i = 0;
  const typeInterval = setInterval(() => {
    i++;
    setTypedText(fullText.slice(0, i));
    if (i >= fullText.length) {
      clearInterval(typeInterval);
      setTimeout(() => setIsExiting(true), 1000);
    }
  }, 160);
  return () => clearInterval(typeInterval);
}, []);

  useEffect(() => {
    if (isExiting) {
      const target = document.querySelector('.nav-logo');
      if (target && textRef.current) {
        const targetRect = target.getBoundingClientRect();
        const sourceRect = textRef.current.getBoundingClientRect();

        const scale = targetRect.height / sourceRect.height;
        const translateX = (targetRect.left + targetRect.width / 2) - (sourceRect.left + sourceRect.width / 2);
        const translateY = (targetRect.top + targetRect.height / 2) - (sourceRect.top + sourceRect.height / 2);

        textRef.current.style.setProperty('--tx', `${translateX}px`);
        textRef.current.style.setProperty('--ty', `${translateY}px`);
        textRef.current.style.setProperty('--sc', scale);
      }
      const timer = setTimeout(onComplete, 950);
return () => clearTimeout(timer);
    }
  }, [isExiting, onComplete]);

  return (
    <div className={`intro-overlay ${isExiting ? 'intro-exiting' : ''}`}>
      <h1 className="intro-text" ref={textRef}>
        {typedText}
        <span className="intro-cursor">|</span>
      </h1>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState('light');
  const [activeProject, setActiveProject] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [demoPageProject, setDemoPageProject] = useState(null);
  const [savedScrollY, setSavedScrollY] = useState(0);
  const [expandedTags, setExpandedTags] = useState({});
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    document.body.style.overflow = showIntro ? 'hidden' : '';
  }, [showIntro]);

  const openDemoPage = (project) => {
  setSavedScrollY(window.scrollY);
  setDemoPageProject(project);
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
};

  const closeDemoPage = () => {
  setDemoPageProject(null);
  setTimeout(() => {
    window.scrollTo({ top: savedScrollY, left: 0, behavior: 'instant' });
  }, 0);
};

  const toggleTags = (index) => {
    setExpandedTags(prev => ({ ...prev, [index]: !prev[index] }));
  };

  // Syncing theme toggle cleanly with HTML data attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  if (demoPageProject) {
    return <ProjectDemoPage project={demoPageProject} onBack={closeDemoPage} />;
  }

  return (
  <>
    {showIntro && <IntroAnimation onComplete={() => setShowIntro(false)} />}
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
        <span
  className="nav-logo"
  onClick={() => setShowIntro(true)}
  style={{ fontSize: '1.2rem', fontWeight: '700', cursor: 'pointer' }}
>
  DISHA G
</span>

        <div className="nav-links">
          <a href="#about" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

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
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          )}
        </button>
      </nav>

      <section id="about" className="fade-in about-section">
        <h2 style={exactHeadingStyle}>About Me!</h2>
        <div className="profile-circle">
  <img src={profilePhoto} alt="Disha G" className="profile-img" />
</div>
        <h1 className="about-name">Disha G</h1>

        <a 
          href="/DISHA_resume.pdf" 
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
        <h2 style={exactHeadingStyle}>My Projects!</h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <img src={project.image} alt={project.title} className="project-card-image" />

              <div className="project-card-body">
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.shortDesc}</p>

                <button className="read-more-link" onClick={() => setActiveProject(project)}>
                  Read More
                </button>

                <div className="project-tags">
                  {(expandedTags[index] ? project.tags : project.tags.slice(0, 3)).map((tag, i) => (
                    <span className="tag" key={i}>{tag}</span>
                  ))}
                  {project.tags.length > 3 && (
                    <span
                      className="tag tag-more"
                      onClick={() => toggleTags(index)}
                      style={{ cursor: 'pointer' }}
                    >
                      {expandedTags[index] ? 'Show less' : `+${project.tags.length - 3}`}
                    </span>
                  )}
                </div>

                <div className="project-card-buttons">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                    Code
                  </a>
                  {project.demoPage ? (
                    <button className="btn-outline" onClick={() => openDemoPage(project)}>
                      Demo
                    </button>
                  ) : (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-outline">
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {activeProject && (
          <div className="modal-overlay" onClick={() => setActiveProject(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{activeProject.title}</h2>
                <button className="modal-close" onClick={() => setActiveProject(null)}>×</button>
              </div>

              <div
                className="modal-image-wrapper"
                onClick={() => setLightboxImage(activeProject.image)}
              >
                <img src={activeProject.image} alt={activeProject.title} className="modal-image" />
                <div className="image-expand-overlay">
                  <span className="expand-icon">⤢</span>
                </div>
              </div>

              <p className="modal-desc">{activeProject.fullDesc}</p>

              {activeProject.keyFeatures && (
                <>
                  <h4 className="modal-subheading">Key Features</h4>
                  <ul className="modal-features">
                    {activeProject.keyFeatures.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </>
              )}

              <div className="modal-buttons">
                <a href={activeProject.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  View Code
                </a>
                {activeProject.demoPage ? (
                  <button className="btn-filled" onClick={() => { setActiveProject(null); openDemoPage(activeProject); }}>
                    Live Demo
                  </button>
                ) : (
                  <a href={activeProject.demo} target="_blank" rel="noopener noreferrer" className="btn-filled">
                    Live Demo
                  </a>
                )}
              </div>
            </div>

            {lightboxImage && (
              <div className="lightbox-overlay" onClick={() => setLightboxImage(null)}>
                <img src={lightboxImage} alt="Full view" className="lightbox-image" />
                <button className="lightbox-close" onClick={() => setLightboxImage(null)}>×</button>
              </div>
            )}
          </div>
        )}
      </section>

      <section id="contact" style={{ padding: '80px 20px', maxWidth: '1000px', margin: 'auto' }}>
        <div className="contact-heading" style={{ textAlign: 'center' }}>
          <h2 style={exactHeadingStyle}>Contact Me!</h2>
          <p style={{ fontWeight: '500', marginTop: '-35px', marginBottom: '50px' }}>Made With 💙 by Disha G</p>
        </div>
        
        <div className="contact-grid">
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
  </>
  );
}

export default App;