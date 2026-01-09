import React from 'react';
import './App.css'; 

function App() {
  return (
    <div className="App">
      <header role="banner">
        <h1>EL KOULFA Hassane</h1>
        <nav>
          <ul>
            <li><a href="#news">News</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About</a></li>
          </ul>
        </nav>
      </header>

      <main role="main">
        {/* Hero / Profile Section */}
        <section className="profile-container">
          <img 
            src="https://via.placeholder.com/200" 
            alt="Profile" 
            className="profile-image" 
          />
          <div className="profile-details">
            <p><strong>Associate Professor</strong> at University Name</p>
            <p>Member of the Research Team</p>
          </div>
        </section>
        
        {/* Latest News Section */}
        <section className="news-section" id="news">
          <h2>Latest News:</h2>
          <ul className="news-list">
            <li>
              <span className="date">10 November, 2025:</span> More information on our newly created project available soon.
            </li>
            <li>
              <span className="date">1 November, 2025:</span> Our paper on Hybrid differentiable models has been accepted!
            </li>
            <li>
              <span className="date">18 September, 2025:</span> New publication accepted to NeurIPS.
            </li>
            <li>
              <span className="date">17 July, 2025:</span> Thrilled to share that my project has been funded.
            </li>
          </ul>
        </section>

        {/* Existing Projects Section - adapted */}
        <section id="projects" className="news-section" style={{ animationDelay: '0.5s' }}>
          <h2>Current Projects</h2>
          <div className="project-card">
            <h3>Portfolio Development</h3>
            <p>Building a secure, responsive portfolio using React and CSP optimization.</p>
          </div>
        </section>
      </main>
      
      <footer style={{ textAlign: 'center', marginTop: '60px', fontSize: '0.8rem', color: '#aaa' }}>
        <p>&copy; {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
