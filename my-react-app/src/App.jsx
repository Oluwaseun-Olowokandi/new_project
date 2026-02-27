import Header from './Header.jsx';
import './App.css';

function App() {
  return (
    <>
      <Header />

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          Hi! I'm a passionate developer who loves building beautiful and
          functional web applications. I enjoy turning ideas into reality
          through clean, efficient code.
        </p>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <h3>Project One</h3>
            <p>A brief description of your first project.</p>
          </div>
          <div className="project-card">
            <h3>Project Two</h3>
            <p>A brief description of your second project.</p>
          </div>
          <div className="project-card">
            <h3>Project Three</h3>
            <p>A brief description of your third project.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Feel free to reach out!</p>
        <ul className="contact-list">
          <li>Email: your.email@example.com</li>
          <li>GitHub: github.com/yourusername</li>
          <li>LinkedIn: linkedin.com/in/yourusername</li>
        </ul>
      </section>
    </>
  );
}

export default App;
