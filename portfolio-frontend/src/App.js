import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // Calling your Django REST API
    axios.get('http://127.0.0.1:8000/api/projects/')
      .then(response => {
        setProjects(response.data);
      })
      .catch(error => {
        console.error("Error fetching the projects:", error);
      });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>My Developer Portfolio</h1>
      </header>
      
      <main className="project-list" style={{ padding: '20px' }}>
        {projects.length === 0 ? (
          <p>Loading projects... (Make sure your Django server is running!)</p>
        ) : (
          projects.map(project => (
            <div key={project.id} className="project-card" style={{
              border: '1px solid #ccc',
              borderRadius: '8px',
              padding: '15px',
              margin: '10px 0',
              textAlign: 'left',
              position: 'relative' // Needed for the highlight spot
            }}>
              {/* This is your non-intrusive "Red Spot" highlight logic */}
              {project.is_emergency && <span className="status-highlight"></span>}
              
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <p><strong>Technologies:</strong> {project.tech_stack}</p>
              
              {project.github_link && (
                <a href={project.github_link} target="_blank" rel="noreferrer">
                  View Source Code
                </a>
              )}
            </div>
          ))
        )}
      </main>
    </div>
  );
}

export default App;