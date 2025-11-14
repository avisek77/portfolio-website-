import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  const [displayText, setDisplayText] = useState('');
  const fullName = 'AVISEK LAMICHHANE';
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullName.length) {
        setDisplayText(fullName.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsTypingComplete(true);
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-name-container">
            <h1 className={`hero-name ${isTypingComplete ? 'typing-complete' : ''}`}>
              {displayText}
              {!isTypingComplete && <span className="cursor">|</span>}
            </h1>
          </div>
          <p className="hero-subtitle">Full Stack Developer & Software Engineer</p>
          <p className="hero-description">
            Crafting seamless digital experiences with modern technologies.
            Specializing in React, Node.js, and cloud solutions.
          </p>
          <div className="hero-cta">
            <Link to="/projects" className="cta-primary">View My Work</Link>
            <Link to="/contact" className="cta-secondary">Get In Touch</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <span className="icon">💻</span>
            <span className="text">Web Development</span>
          </div>
          <div className="floating-card card-2">
            <span className="icon">🚀</span>
            <span className="text">Modern Tech Stack</span>
          </div>
          <div className="floating-card card-3">
            <span className="icon">⚡</span>
            <span className="text">Fast Performance</span>
          </div>
        </div>
      </section>

      <section className="services">
        <div className="container">
          <h2 className="section-title">What I Offer</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🎨</div>
              <h3>UI/UX Design</h3>
              <p>Creating intuitive and beautiful user interfaces with attention to detail and user experience.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">⚙️</div>
              <h3>Backend Development</h3>
              <p>Building robust and scalable server-side applications with modern frameworks and best practices.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📱</div>
              <h3>Responsive Design</h3>
              <p>Ensuring seamless experiences across all devices with mobile-first development approach.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">☁️</div>
              <h3>Cloud Solutions</h3>
              <p>Deploying and managing applications on cloud platforms for optimal performance and reliability.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-work">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-preview">
            <div className="project-preview-card">
              <div className="project-image-placeholder">
                <span className="placeholder-icon">🏠</span>
              </div>
              <h3>DreamStayz</h3>
              <p>A comprehensive travel booking platform</p>
              <Link to="/projects" className="project-link">Learn More →</Link>
            </div>
            <div className="project-preview-card">
              <div className="project-image-placeholder">
                <span className="placeholder-icon">🔐</span>
              </div>
              <h3>CONTEGRITY</h3>
              <p>Secure communication and collaboration tool</p>
              <Link to="/projects" className="project-link">Learn More →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
