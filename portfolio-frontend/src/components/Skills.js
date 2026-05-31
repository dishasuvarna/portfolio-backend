import React from 'react';
import { 
  SiHtml5, SiCss3, SiJavascript, 
  SiPython, SiDjango, SiMysql, SiCplusplus 
} from 'react-icons/si';

const Skills = () => {
  return (
    <section id="skills" style={{ padding: '80px 20px', maxWidth: '800px', margin: 'auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '50px' }}>My Skills!</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '50px' }}>
        
        {/* Frontend - Testing with explicit Red color */}
        <div style={{ textAlign: 'center' }}>
          <h3>Frontend Development</h3>
          <div style={{ fontSize: '3rem', display: 'flex', justifyContent: 'center', gap: '20px' }}>
            <SiHtml5 style={{ color: 'red' }} />
            <SiCss3 style={{ color: 'red' }} />
            <SiJavascript style={{ color: 'red' }} />
          </div>
          <p>HTML, CSS, JavaScript</p>
        </div>

        {/* Backend - Testing with explicit Red color */}
        <div style={{ textAlign: 'center' }}>
          <h3>Backend Development</h3>
          <div style={{ fontSize: '3rem', display: 'flex', justifyContent: 'center', gap: '20px' }}>
            <SiPython style={{ color: 'red' }} />
            <SiDjango style={{ color: 'red' }} />
          </div>
          <p>Python, Django, Django REST Framework</p>
        </div>

        {/* Database & Fundamentals */}
        <div style={{ textAlign: 'center' }}>
          <h3>Database & Fundamentals</h3>
          <div style={{ fontSize: '3rem', display: 'flex', justifyContent: 'center', gap: '20px' }}>
            <SiMysql style={{ color: 'red' }} />
            <SiCplusplus style={{ color: 'red' }} />
          </div>
          <p>MySQL, C++</p>
        </div>

      </div>
    </section>
  );
};

export default Skills;