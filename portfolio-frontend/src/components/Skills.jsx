import React from 'react';
import './Skills.css';

const techSkills = [
  {
    name: "HTML",
    icon: "https://unpkg.com/devicon@latest/icons/html5/html5-original.svg",
    isSvgComponent: false
  },
  {
    name: "CSS",
    icon: "https://unpkg.com/devicon@latest/icons/css3/css3-original.svg",
    isSvgComponent: false
  },
  {
    name: "JavaScript",
    icon: "https://unpkg.com/devicon@latest/icons/javascript/javascript-original.svg",
    isSvgComponent: false
  },
  {
    name: "Python",
    icon: "https://unpkg.com/devicon@latest/icons/python/python-original.svg",
    isSvgComponent: false
  },
  {
    name: "Django",
    icon: "https://unpkg.com/devicon@latest/icons/django/django-plain.svg",
    isSvgComponent: false
  },
  {
    name: "Django REST Framework",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="skill-icon">
        <rect width="24" height="24" rx="5" fill="#A30000" />
        <text x="50%" y="38%" dominantBaseline="middle" textAnchor="middle" fill="#FFFFFF" fontSize="4.2" fontWeight="800" fontFamily="system-ui, -apple-system, sans-serif">DJANGO</text>
        <text x="50%" y="70%" dominantBaseline="middle" textAnchor="middle" fill="#FFFFFF" fontSize="3.8" fontWeight="700" fontFamily="system-ui, -apple-system, sans-serif">REST API</text>
      </svg>
    ),
    isSvgComponent: true
  },
  {
    name: "SQL",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="skill-icon">
        <rect width="24" height="24" rx="5" fill="#00618A" />
        <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="system-ui, -apple-system, sans-serif">SQL</text>
      </svg>
    ),
    isSvgComponent: true
  },
  {
    name: "C++ (Data Structures & Algorithms)",
    icon: "https://unpkg.com/devicon@latest/icons/cplusplus/cplusplus-original.svg",
    isSvgComponent: false
  }
];

export default function SkillsSection() {
  const unifiedCardStyle = {
    flex: '0 0 auto',
    width: '170px',
    minHeight: '160px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box'
  };

  return (
    <section id="skills" style={{ padding: '80px 20px', maxWidth: '1100px', margin: 'auto' }}>
      <h2 className="section-title">My Skills!</h2>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '25px',
        width: '100%'
      }}>
        {techSkills.map((skill, index) => (
          <div key={index} className="skill-card" style={unifiedCardStyle}>
            <div className="icon-wrapper">
              {skill.isSvgComponent ? (
                skill.icon
              ) : (
                <img src={skill.icon} alt={`${skill.name} logo`} className="skill-icon" />
              )}
            </div>
            <p className="skill-name" style={{ textAlign: 'center', margin: '10px 0 0 0' }}>{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}