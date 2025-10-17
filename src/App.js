import React, { useState } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const sections = {
    home: (
      <div className="section-content home">
        <div className="profile-photo-wrapper">
          <img
            src="/pranav.jpeg"
            alt="Pranav Santosh Wable"
            className="profile-photo"
          />
        </div>
        <h1>Pranav Santosh Wable</h1>
        <p className="subtitle">Aspiring Web Developer & Creative Thinker</p>
      </div>
    ),

    projects: (
      <div className="section-content">
        <h2>My Projects</h2>
        <ul>
          <li><strong>Portfolio Website:</strong> This very site you're viewing!</li>
          <li><strong>Expense Tracker:</strong> Manage daily expenses effortlessly.</li>
          <li><strong>Recipe Finder:</strong> Discover recipes based on your ingredients.</li>
        </ul>
      </div>
    ),

    hobbies: (
      <div className="section-content">
        <h2>Hobbies</h2>
        <div className="hobbies-grid">
          <div className="hobby-item">💻 <span>Coding</span></div>
          <div className="hobby-item">♟️ <span>Chess</span></div>
          <div className="hobby-item">📚 <span>Reading Tech Blogs</span></div>
          <div className="hobby-item">🏊‍♂️ <span>Swimming</span></div>
          <div className="hobby-item">🎵 <span>Music</span></div>
          <div className="hobby-item">🎮 <span>Gaming</span></div>
        </div>
      </div>
    ),

    certificates: (
      <div className="section-content">
        <h2>Certificates</h2>
        <ul>
          <li>
            <a href="https://coursera.org/verify/0BQUO7JMR0YV" target="_blank" rel="noopener noreferrer">
              Agile with Atlassian Jira
            </a>
          </li>
          <li>
            <a href="https://coursera.org/verify/7ZCXBEKJBCUO" target="_blank" rel="noopener noreferrer">
              Agile Project Management
            </a>
          </li>
          <li>
            <a href="https://coursera.org/verify/16T97L3WYYRK" target="_blank" rel="noopener noreferrer">
              Software Engineering: Modeling Software Systems using UML
            </a>
          </li>
        </ul>
      </div>
    ),

    contact: (
      <div className="section-content">
        <h2>Contact Me</h2>
        <p>Email: <a href="mailto:pranavwable@gmail.com">pranavwable@gmail.com</a></p>
        <p>
          LinkedIn:{' '}
          <a href="https://linkedin.com/in/pranavwable" target="_blank" rel="noopener noreferrer">
            Pranav Wable
          </a>
        </p>
      </div>
    ),
  };

  return (
    <div className={`App ${darkMode ? 'dark' : ''}`}>
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="profile-photo-wrapper">
            <img src="/pranav.jpeg" alt="Pranav Santosh Wable" className="profile-photo" />
          </div>
          <h2>Pranav S. Wable</h2>
          <p className="subtitle">Web Developer</p>
          <button className="dark-mode-toggle" onClick={toggleDarkMode}>
            {darkMode ? '🌞 Light' : '🌙 Dark'}
          </button>
        </div>

        <nav className="sidebar-nav">
          {Object.keys(sections).map(key => (
            <button
              key={key}
              className={`nav-link ${activeSection === key ? 'active' : ''}`}
              onClick={() => setActiveSection(key)}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </nav>

        <footer className="sidebar-footer">
          &copy; 2025 Pranav Santosh Wable
        </footer>
      </aside>

      <main className="main-content">
        {sections[activeSection]}
      </main>
    </div>
  );
}

export default App;
