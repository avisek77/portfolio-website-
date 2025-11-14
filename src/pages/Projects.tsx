import '../styles/Projects.css';
import contegrityImage from '../assets/image.png';
import dreamstayzImage from '../assets/image copy.png';

const Projects = () => {
  return (
    <div className="projects">
      <div className="projects-container">
        <section className="projects-hero">
          <h1>My Projects</h1>
          <p className="projects-tagline">
            Showcasing innovative solutions and creative implementations
          </p>
        </section>

        <section className="projects-list">
          <div className="project-card featured">
            <div className="project-image">
              <img src={dreamstayzImage} alt="DreamStayz Project Screenshot" />
              <div className="image-overlay">
                <span className="overlay-text">View Project Details</span>
              </div>
            </div>
            <div className="project-content">
              <div className="project-header">
                <h2>DreamStayz</h2>
                <span className="featured-badge">Featured</span>
              </div>
              <p className="project-description">
                A comprehensive travel booking platform that revolutionizes the way people discover
                and book accommodations. Built with modern technologies to provide seamless user
                experience across all devices.
              </p>
              <div className="project-details">
                <div className="detail-item">
                  <h4>Key Features</h4>
                  <ul>
                    <li>Real-time booking system</li>
                    <li>Advanced search and filtering</li>
                    <li>Secure payment integration</li>
                    <li>User reviews and ratings</li>
                    <li>Interactive maps</li>
                  </ul>
                </div>
                <div className="detail-item">
                  <h4>Technologies Used</h4>
                  <div className="tech-stack">
                    <span className="tech-badge">React</span>
                    <span className="tech-badge">Node.js</span>
                    <span className="tech-badge">PostgreSQL</span>
                    <span className="tech-badge">AWS</span>
                    <span className="tech-badge">Stripe</span>
                  </div>
                </div>
              </div>
              <div className="project-links">
                <a href="https://group-project-dreamstayz.onrender.com" className="project-link primary" target="_blank" rel="noopener noreferrer">View Live</a>
                <a href="https://github.com/avisek77" className="project-link secondary" target="_blank" rel="noopener noreferrer">View Code</a>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">
              <img src={contegrityImage} alt="CONTEGRITY Project Screenshot" />
              <div className="image-overlay">
                <span className="overlay-text">View Project Details</span>
              </div>
            </div>
            <div className="project-content">
              <div className="project-header">
                <h2>CONTEGRITY</h2>
              </div>
              <p className="project-description">
                CONTEGRITY is a practical decision support tool that helps individuals and organisations to better address conflicts of interest (COI), to meet their professional obligations and to maintain trust. The CONTEGRITY tool bridges the gap between organisational policies, guidelines, checklists and case studies on COI and the actual situations in which competing and conflicting interests need to be addressed. By providing a practical way of thinking through the identification, appraisal and management of COI, CONTEGRITY supports the implementation of relevant policies and procedures
              </p>
              <div className="project-details">
                <div className="detail-item">
                  <h4>Key Features</h4>
                  <ul>
                    <li>Conflict of interest identification</li>
                    <li>Risk and benefit assessment</li>
                    <li>Management plan development</li>
                    <li>81-question comprehensive survey</li>
                    <li>Printable management plans</li>
                  </ul>
                </div>
                <div className="detail-item">
                  <h4>Technologies Used</h4>
                  <div className="tech-stack">
                    <span className="tech-badge">React</span>
                    <span className="tech-badge">TypeScript</span>
                    <span className="tech-badge">Node.js</span>
                    <span className="tech-badge">PostgreSQL</span>
                    <span className="tech-badge">AWS</span>
                  </div>
                </div>
              </div>
              <div className="project-links">
                <a href="https://contegrityethics.com.au/" className="project-link primary" target="_blank" rel="noopener noreferrer">View Live</a>
                <a href="https://github.com/avisek77" className="project-link secondary" target="_blank" rel="noopener noreferrer">View Code</a>
              </div>
            </div>
          </div>
        </section>

        <section className="other-projects">
          <h2>Other Notable Projects</h2>
          <div className="small-projects-grid">
            <div className="small-project-card">
              <div className="small-icon">📊</div>
              <h3>Analytics Dashboard</h3>
              <p>Real-time data visualization platform</p>
              <div className="small-tech">
                <span>React</span>
                <span>D3.js</span>
              </div>
            </div>
            <div className="small-project-card">
              <div className="small-icon">🛒</div>
              <h3>E-Commerce Platform</h3>
              <p>Full-featured online shopping solution</p>
              <div className="small-tech">
                <span>Next.js</span>
                <span>Stripe</span>
              </div>
            </div>
            <div className="small-project-card">
              <div className="small-icon">📱</div>
              <h3>Mobile App</h3>
              <p>Cross-platform mobile application</p>
              <div className="small-tech">
                <span>React Native</span>
                <span>Firebase</span>
              </div>
            </div>
            <div className="small-project-card">
              <div className="small-icon">🤖</div>
              <h3>AI Chatbot</h3>
              <p>Intelligent customer service assistant</p>
              <div className="small-tech">
                <span>Python</span>
                <span>TensorFlow</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Projects;
