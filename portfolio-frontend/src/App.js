import React, { useState } from 'react';
import './App.css';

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
      <nav style={{ position: 'sticky', top: 0, padding: '20px 50px', display: 'flex', justifyContent: 'space-between', zIndex: 1000, background: 'var(--bg)' }}>
        <span>DISHA G</span>
        <button onClick={toggleTheme} className="btn">Toggle Mode</button>
      </nav>

      <section className="fade-in" style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2>About Me!</h2>
        <div style={{ width: '150px', height: '150px', borderRadius: '50%', margin: '20px auto', border: '2px solid var(--text)' }}></div>
        <h1>Disha G</h1>
        <button className="btn" style={{ margin: '20px' }}>Download Resume</button>
        <p style={{ maxWidth: '600px', margin: 'auto' }}>Passionate Computer Science Engineering student focused on building scalable backend systems and efficient code.</p>
      </section>

      <section style={{ padding: '80px 20px', maxWidth: '1000px', margin: 'auto' }}>
        <h2>My Skills!</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          <div className="card"><h3>Web Development</h3>
            {['HTML', 'CSS', 'React.js', 'Django REST'].map(s => <span className="pill" style={{margin:'5px', display:'inline-block'}}>{s}</span>)}
          </div>
          <div className="card"><h3>Languages</h3>
            {['C++', 'Python', 'JavaScript'].map(s => <span className="pill" style={{margin:'5px', display:'inline-block'}}>{s}</span>)}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 20px', maxWidth: '1000px', margin: 'auto' }}>
        <h2>My Projects!</h2>
        <Project title="AI Resume Analyzer" problem="Manual screening efficiency." tech="Django, React, OpenAI API" />
      </section>

      {/* New Contact Section */}
      <section id="contact" style={{ padding: '80px 20px', maxWidth: '900px', margin: 'auto' }}>
  <h2 style={{ textAlign: 'center', marginBottom: '50px' }}>Contact Me!</h2>
  
  <div className="contact-grid">
    <form className="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
      <div className="form-group">
        <label>Name:</label>
        <input type="text" name="name" placeholder="Your name" className="form-input" required />
      </div>
      <div className="form-group">
        <label>Email:</label>
        <input type="email" name="email" placeholder="yourname@domain.com" className="form-input" required />
      </div>
      <div className="form-group">
        <label>Message:</label>
        <textarea name="message" placeholder="Your message" className="form-input" rows="1" required></textarea>
      </div>
      <button type="submit" className="form-submit-btn">Submit</button>
    </form>

    <div>
      <h3>Social Media</h3>
      <div className="social-links-row">
        {['twitter', 'github', 'linkedin', 'email'].map((icon) => (
          <a key={icon} href="#" className="social-btn">
            <img src={`/${icon}.png`} alt={icon} style={{ width: '24px', height: '24px' }} />
          </a>
        ))}
      </div>
    </div>
  </div>
</section>
    </div>
  );
}

export default App;